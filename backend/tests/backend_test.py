"""Backend regression tests for Efforts Solutions IT API.

Covers:
- GET /api/            heartbeat
- GET /api/health      readiness + mongo ping
- POST /api/lead       capture enquiry, persistence
- GET /api/leads/count public counter
- Public static files served by ingress: /robots.txt, /sitemap.xml
"""

import os
import time
import uuid

import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://10c13414-96e7-47ee-9d4b-113dca97fff0.preview.emergentagent.com").rstrip("/")


@pytest.fixture(scope="session")
def api():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ── /api/ heartbeat ─────────────────────────────────────────────────────────
class TestRoot:
    def test_root_returns_operational(self, api):
        r = api.get(f"{BASE_URL}/api/")
        assert r.status_code == 200
        data = r.json()
        assert data.get("service") == "efforts-solutions-it"
        assert data.get("status") == "operational"
        assert "version" in data


# ── /api/health ─────────────────────────────────────────────────────────────
class TestHealth:
    def test_health_ok_and_mongo(self, api):
        r = api.get(f"{BASE_URL}/api/health")
        assert r.status_code == 200
        data = r.json()
        assert data.get("ok") is True
        assert data.get("mongo") is True


# ── /api/lead ───────────────────────────────────────────────────────────────
class TestLead:
    def test_create_lead_minimum_fields(self, api):
        payload = {
            "name": "TEST_Auto",
            "email": f"test_{uuid.uuid4().hex[:8]}@example.com",
            "message": "Hello from backend_test minimal",
        }
        r = api.post(f"{BASE_URL}/api/lead", json=payload)
        assert r.status_code == 201, r.text
        data = r.json()
        assert data.get("ok") is True
        assert isinstance(data.get("id"), str) and len(data["id"]) > 0
        assert isinstance(data.get("received_at"), str)

    def test_create_lead_all_fields(self, api):
        payload = {
            "name": "TEST_Full",
            "email": f"full_{uuid.uuid4().hex[:8]}@example.com",
            "phone": "+971501234567",
            "message": "Full payload integration test",
            "source": "backend_test",
        }
        r = api.post(f"{BASE_URL}/api/lead", json=payload)
        assert r.status_code == 201, r.text
        data = r.json()
        assert data["ok"] is True
        assert "id" in data

    def test_lead_invalid_email_returns_422(self, api):
        payload = {"name": "TEST_Bad", "email": "not-an-email", "message": "x"}
        r = api.post(f"{BASE_URL}/api/lead", json=payload)
        assert r.status_code == 422

    def test_lead_empty_name_returns_422(self, api):
        payload = {"name": "", "email": "ok@example.com", "message": "x"}
        r = api.post(f"{BASE_URL}/api/lead", json=payload)
        assert r.status_code == 422

    def test_lead_empty_message_returns_422(self, api):
        payload = {"name": "ok", "email": "ok@example.com", "message": ""}
        r = api.post(f"{BASE_URL}/api/lead", json=payload)
        assert r.status_code == 422

    def test_lead_missing_required_returns_422(self, api):
        r = api.post(f"{BASE_URL}/api/lead", json={"email": "ok@example.com"})
        assert r.status_code == 422


# ── /api/leads/count ────────────────────────────────────────────────────────
class TestLeadsCount:
    def test_count_increases_after_post(self, api):
        # initial count
        r0 = api.get(f"{BASE_URL}/api/leads/count")
        assert r0.status_code == 200
        before = r0.json().get("total", 0)
        assert isinstance(before, int)

        # post a lead
        payload = {
            "name": "TEST_Counter",
            "email": f"counter_{uuid.uuid4().hex[:8]}@example.com",
            "message": "counter increment",
        }
        rp = api.post(f"{BASE_URL}/api/lead", json=payload)
        assert rp.status_code == 201

        # mongo writes are durable but allow a tick
        time.sleep(0.2)

        r1 = api.get(f"{BASE_URL}/api/leads/count")
        assert r1.status_code == 200
        after = r1.json().get("total", 0)
        assert after >= before + 1, f"expected count to grow: before={before} after={after}"


# ── Public assets via ingress (frontend) ───────────────────────────────────
class TestPublicAssets:
    def test_robots_txt(self, api):
        r = requests.get(f"{BASE_URL}/robots.txt")
        assert r.status_code == 200
        body = r.text
        assert "Sitemap" in body
        assert "effortz.com/sitemap.xml" in body

    def test_sitemap_xml(self, api):
        r = requests.get(f"{BASE_URL}/sitemap.xml")
        assert r.status_code == 200
        body = r.text
        assert "<urlset" in body
        # spec says at least 12 url entries
        assert body.count("<url>") >= 12
