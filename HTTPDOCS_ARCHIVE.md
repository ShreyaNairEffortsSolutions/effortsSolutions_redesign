# httpdocs.zip Archive

`httpdocs.zip` is too large for normal GitHub Git storage, and GitHub LFS upload is currently unavailable for this repository because the LFS budget is exceeded.

The archive has been uploaded to this repository as GitHub Release assets:

Release: https://github.com/ShreyaNairEffortsSolutions/effortsSolutions_redesign/releases/tag/httpdocs-archive-2026-07-02

Download all files:

- `HTTPDOCS_SPLIT_CHECKSUMS.txt`
- `httpdocs.zip.part-000`
- `httpdocs.zip.part-001`
- `httpdocs.zip.part-002`

Reconstruct the original archive:

```bash
cat httpdocs.zip.part-* > httpdocs.zip
shasum -a 256 httpdocs.zip
```

Expected original SHA256:

```text
fa8cecc78b54c85ec7296f68b4c045d0592aa0d7a25ebcb872a3a6e13152fa14
```

Expected original size:

```text
5392408111 bytes
```
