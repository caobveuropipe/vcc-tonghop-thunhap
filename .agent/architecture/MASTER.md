---
description: Kiến trúc tổng thể của dự án Module_TongHopTn_TheoChuanHoa
last_updated: 2026-03-24
---

# Module_TongHopTn_TheoChuanHoa - Architecture Master

## Tổng quan kiến trúc

```mermaid
graph TD
    subgraph Client
        A[pgReport.js/HTML] --> B[General.js]
        B --> C[SpinnerModal.html]
    end
    Client -- clasp push --> D[Google Apps Script]
    D -- API --> E[Google Sheets]
```

---

## Tech Stack

| Component | Technology |
|-----------|-----------|
| Frontend | HTML5, Vanilla JavaScript, CSS3 |
| Backend | Google Apps Script (Server-side JS) |
| Database | Google Sheets |
| Infrastructure | Google Cloud (Apps Script Project) |

---

## Deployment

| Environment | Service | URL |
|-------------|---------|-----|
| DEV | Apps Script | [clasp open] |

---

*Xem [CONTEXT.md](../CONTEXT.md) để quick overview dự án*
