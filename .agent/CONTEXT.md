# Module_TongHopTn_TheoChuanHoa - Context for AI Assistants

---

## 1. Project Overview

- **Tên dự án**: Module_TongHopTn_TheoChuanHoa
- **Repo**: d:\Project_VCC\Module_TongHopTn_TheoChuanHoa
- **Trạng thái**: Development

### Tech Stack
- Frontend: HTML/JavaScript/CSS (Embedded in GAS Web App)
- Backend: Google Apps Script (.js - Clasp)
- Database: Google Sheets
- Auth: Google Identity Services (Default GAS)
- Infrastructure: Clasp (Command Line Apps Script Projects)

---

## 2. 📂 .agent/ Directory Navigation

### Architecture
| File | Mô tả |
|------|--------|
| [architecture/MASTER.md](./architecture/MASTER.md) | Kiến trúc tổng thể hệ thống |

### Changelog
| File | Mô tả |
|------|--------|
| [changelog/CHANGELOG-UI.md](./changelog/CHANGELOG-UI.md) | Thay đổi giao diện (HTML/CSS/Client JS) |
| [changelog/CHANGELOG-GAS.md](./changelog/CHANGELOG-GAS.md) | Thay đổi logic Backend (Google Apps Script) |

### Workflows
| Workflow | Mô tả |
|----------|--------|
| `multi-agent-skills/skill-feature-plan.md` | Lập kế hoạch tính năng |
| `multi-agent-skills/skill-update-docs.md` | ⭐ Cập nhật docs sau mỗi lần code |

---

## 3. ⛔ Critical Files

| File | Mức độ | Ghi chú |
|------|--------|---------|
| [Client/pgReport.js](file:///d:/Project_VCC/Module_TongHopTn_TheoChuanHoa/Client/pgReport.js) | 🔴 CRITICAL | File chứa logic chính của hệ thống |
| [Client/pgReportJs.html](file:///d:/Project_VCC/Module_TongHopTn_TheoChuanHoa/Client/pgReportJs.html) | 🔴 CRITICAL | Chứa toàn bộ Script Client side |
| [Client/.clasp.json](file:///d:/Project_VCC/Module_TongHopTn_TheoChuanHoa/Client/.clasp.json) | 🟡 IMPORTANT | File cấu hình kết nối tới Google Apps Script |

---

## 4. Quick Commands

```powershell
# Deploy
clasp push
```

---

*Last updated: 2026-03-24 | v1.0.0*
