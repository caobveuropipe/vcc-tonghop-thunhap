# Module Tổng hợp Thu nhập (UTT) - Context for AI Assistants

---

## 1. Project Overview

- **Tên dự án**: Module Tổng hợp Thu nhập (UTT)
- **Repo**: https://github.com/caobveuropipe/utt-luong1.git
- **Trạng thái**: Maintenance & Feature Expansion
- **Mô tả**: Hệ thống tổng hợp dữ liệu thu nhập và hiệu suất chi tiết từ nhiều nguồn Google Sheets cho dự án VCC.

### Tech Stack
- **Frontend**: HTML5/Vanilla JS (GAS Modal/Web App), DataTables, Bootstrap 5.
- **Backend**: Google Apps Script (V8 Engine).
- **Database**: Google Sheets (Phân tán qua nhiều file ID).
- **Auth**: Google OAuth 2.0 (Implicit through GAS session).
- **Tools**: clasp (Command Line Apps Script Projects).

---

## 2. `.agent/` Directory Navigation

### Core Maps
| File | Mô tả |
|------|------|
| [CONTEXT.md](./CONTEXT.md) | Bản đồ nhanh để onboard và resume |
| [KNOWLEDGE_BASE.md](./KNOWLEDGE_BASE.md) | Quyết định kiến trúc và lý do chiến lược |
| [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) | Snapshot cấu trúc thư mục, entry points và commands |

### Architecture
| File | Mô tả |
|------|------|
| [architecture/MASTER.md](./architecture/MASTER.md) | Kiến trúc tổng thể kết nối Client - GAS |

### Changelog
| File | Mô tả |
|------|------|
| [changelog/CHANGELOG-FE.md](./changelog/CHANGELOG-FE.md) | Thay đổi frontend (HTML/JS) |
| [changelog/CHANGELOG-BE.md](./changelog/CHANGELOG-BE.md) | Thay đổi backend (GAS .js) |
| [changelog/CHANGELOG-DB.md](./changelog/CHANGELOG-DB.md) | Thay đổi logic truy vấn dữ liệu Sheets |

### Agent Skills
| Skill | Mô tả |
|------|------|
| [skills/project-init/SKILL.md](./skills/project-init/SKILL.md) | Chuẩn hóa, bổ sung, hoặc audit bộ `.agent/` |
| [skills/feature-plan/SKILL.md](./skills/feature-plan/SKILL.md) | Lập kế hoạch cho feature mới |
| [skills/feature-coordinator/SKILL.md](./skills/feature-coordinator/SKILL.md) | Triển khai feature theo phase và checklist |
| [skills/update-docs/SKILL.md](./skills/update-docs/SKILL.md) | Cập nhật docs sau khi code thay đổi |
| [skills/check-issue/SKILL.md](./skills/check-issue/SKILL.md) | Điều tra root cause của bug hoặc sự cố |

---

## 3. Critical Files

| File | Mức độ | Ghi chú |
|------|------|---------|
| `Client/pgReport.js` | 🔴 CRITICAL | Logic backend xử lý dữ liệu chính (GetData, PhanQuyen) |
| `Client/pgReportJs.html` | 🔴 CRITICAL | Toàn bộ logic Javascript phía Client |
| `Client/pgReportHtml.html` | 🔴 CRITICAL | Giao diện HTML chính của báo cáo |
| `Client/appsscript.json` | 🟡 HIGH | Manifest cấu hình quyền và thư viện LibLink |
| `Client/General.js` | 🔵 MEDIUM | Các hàm helper dùng chung hệ thống |

---

## 4. Quick Commands

```powershell
# Di chuyển vào thư mục Client để làm việc với clasp
cd Client

# Pull code từ Google Apps Script về local
clasp pull

# Push code từ local lên Google Apps Script
clasp push

# Mở bản thảo online
clasp open
```

---

*Last updated: 2026-05-05 | v1.2.0*
