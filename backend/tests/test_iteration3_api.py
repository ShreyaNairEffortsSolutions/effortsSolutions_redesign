"""Iteration 3 — Backend API + static routes regression."""
import os
import requests
import pytest

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://10c13414-96e7-47ee-9d4b-113dca97fff0.preview.emergentagent.com").rstrip("/")


@pytest.fixture
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ── Core API ────────────────────────────────────────────────────────────────
class TestCoreAPI:
    def test_root(self, client):
        r = client.get(f"{BASE_URL}/api/")
        assert r.status_code == 200
        d = r.json()
        assert d["service"] == "efforts-solutions-it"
        assert d["status"] == "operational"

    def test_health(self, client):
        r = client.get(f"{BASE_URL}/api/health")
        assert r.status_code == 200
        d = r.json()
        assert d["ok"] is True
        assert d["mongo"] is True

    def test_leads_count(self, client):
        r = client.get(f"{BASE_URL}/api/leads/count")
        assert r.status_code == 200
        d = r.json()
        assert "total" in d
        assert isinstance(d["total"], int)


# ── Lead capture ────────────────────────────────────────────────────────────
class TestLead:
    def test_create_lead_increments_count(self, client):
        before = client.get(f"{BASE_URL}/api/leads/count").json()["total"]
        payload = {
            "name": "TEST_iter3",
            "email": "test-iter3@example.com",
            "phone": "+971500000000",
            "message": "Iteration 3 regression",
            "source": "iter3-test"
        }
        r = client.post(f"{BASE_URL}/api/lead", json=payload)
        assert r.status_code == 201
        d = r.json()
        assert d["ok"] is True
        assert "id" in d and len(d["id"]) > 0
        assert "received_at" in d

        after = client.get(f"{BASE_URL}/api/leads/count").json()["total"]
        assert after == before + 1

    def test_create_lead_invalid_email(self, client):
        r = client.post(f"{BASE_URL}/api/lead", json={
            "name": "X", "email": "not-an-email", "message": "hi"
        })
        assert r.status_code == 422

    def test_create_lead_missing_field(self, client):
        r = client.post(f"{BASE_URL}/api/lead", json={
            "email": "a@b.com", "message": "hi"
        })
        assert r.status_code == 422


# ── Static routes (robots/sitemap and key SPA routes) ───────────────────────
SPA_ROUTES = [
    "/", "/about-us", "/our-services", "/our-solutions", "/clients",
    "/contact-us", "/technology-updates", "/faq", "/job-openings",
    "/become-a-partner", "/quality-policy", "/privacy-statement",
    "/enterprise-resource-planning", "/wallet-hr", "/ai-agent-recruiter",
    "/service/AI_SafeEye_Solutions", "/service/intelligent-content-automation",
    "/Asset-Management-Software", "/service/it-outsourcing",
    "/service/cyber-security",
]


class TestStatic:
    def test_robots(self, client):
        r = client.get(f"{BASE_URL}/robots.txt")
        assert r.status_code == 200

    def test_sitemap(self, client):
        r = client.get(f"{BASE_URL}/sitemap.xml")
        assert r.status_code == 200

    @pytest.mark.parametrize("route", SPA_ROUTES)
    def test_spa_route_200(self, client, route):
        r = client.get(f"{BASE_URL}{route}")
        assert r.status_code == 200
