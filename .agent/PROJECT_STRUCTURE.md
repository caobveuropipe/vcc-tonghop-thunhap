# Project Structure - Module Tổng hợp Thu nhập (UTT)

> Tạo ngày: 2026-05-05
> Cập nhật gần nhất: 2026-05-05
> Mục đích: Lưu snapshot cấu trúc codebase thực tế của repo tập trung vào folder Client.

---

## 1. Snapshot cây thư mục

```text
Module_TongHopTn_TheoChuanHoa/
├── .agent/                       # Tài liệu hệ thống cho AI agents
│   ├── CONTEXT.md                # Bản đồ nhanh để onboard và resume
│   ├── KNOWLEDGE_BASE.md         # Quyết định kiến trúc chiến lược
│   ├── PROJECT_STRUCTURE.md      # File này
│   ├── active/                   # Feature plans đang triển khai
│   ├── architecture/             # Kiến trúc tổng thể (MASTER.md)
│   ├── changelog/                # Lịch sử thay đổi
│   ├── skills/                   # Skill pack (11 skills)
│   └── workflows/                # Quy trình làm việc
├── Client/                       # Thư mục chứa mã nguồn chính (GAS Project)
│   ├── pgReport.js               # Logic backend: Lấy data, phân quyền, xử lý nghiệp vụ
│   ├── pgReportHtml.html         # Giao diện chính (UI)
│   ├── pgReportJs.html           # Logic Javascript phía client (Event handlers, AJAX)
│   ├── General.js                # Tiện ích backend dùng chung
│   ├── Stylecss.html             # Định nghĩa giao diện CSS
│   ├── pgReportHtmlDataTable.html# Template cho DataTables
│   ├── pgReportHtmlDetail.html   # Template hiển thị chi tiết
│   ├── appsscript.json           # GAS Manifest (Library LibLink, permissions)
│   └── .clasp.json               # Cấu hình clasp cho dự án Client
├── tmp/                          # Các script script hỗ trợ tạm thời
├── .clasp.json                   # Cấu hình clasp ở root (trỏ rootDir vào Client)
└── .gitignore                    # Bỏ qua các file credentials và node_modules
```

---

## 2. Entry Points

| Loại | File/Path | Vai trò | Ghi chú |
|------|-----------|---------|---------|
| Backend Logic | `Client/pgReport.js` | Hàm `pgReport_GetData` | Điểm bắt đầu xử lý dữ liệu báo cáo |
| Frontend UI | `Client/pgReportHtml.html` | Entry point hiển thị giao diện | Gọi từ GAS `doGet` hoặc `showModal` |
| Frontend JS | `Client/pgReportJs.html` | Xử lý logic tại trình duyệt | Tương tác với backend qua `google.script.run` |

---

## 3. Services / Modules chính

| Module | Path | Trách nhiệm | Phụ thuộc chính |
|--------|------|-------------|-----------------|
| Dữ liệu | `Client/pgReport.js` | Truy vấn và tổng hợp từ nhiều file Sheets | `LibLink` (Library), `Sheets` (Advanced Service) |
| Phân quyền | `Client/pgReport.js` | Kiểm tra quyền xem theo Khối (IncomeOfEmployee) | `phanquyenId` trong LibLink |
| Hiển thị | `Client/pgReportJs.html` | Render dữ liệu lên DataTables, xử lý filter | jQuery, DataTables.js |

---

## 4. Config / Infra quan trọng

| File | Nhóm | Ý nghĩa | Lưu ý khi chỉnh sửa |
|------|------|---------|---------------------|
| `Client/appsscript.json` | Manifest | Khai báo thư viện `LibLink` và quyền `Sheets` | Library ID quan trọng để link file master |
| `.clasp.json` | Deploy | Kết nối repo local với GAS Script ID | Không xóa file này để giữ liên kết deploy |
| `Client/General.js` | Helper | Chứa ID các file cấu hình và hàm chuẩn hóa | Cẩn thận khi sửa các hằng số ID |

---

## 5. Commands

| Mục đích | Lệnh | Điều kiện | Ghi chú |
|----------|------|-----------|---------|
| Pull code | `clasp pull` | Đã login clasp | Chạy từ root hoặc trong `Client/` |
| Push code | `clasp push` | Đã login clasp | Cập nhật code lên Apps Script |
| Mở editor | `clasp open` | | Mở Apps Script web editor |

---

## 6. Luồng đọc nhanh cho AI

- **Khi sửa giao diện:** Đọc `Client/pgReportHtml.html` + `Client/Stylecss.html`.
- **Khi sửa logic tương tác UI:** Đọc `Client/pgReportJs.html`.
- **Khi sửa logic tính toán/truy vấn data:** Đọc `Client/pgReport.js`.
- **Khi sửa cấu hình file/quyền:** Đọc `Client/appsscript.json` và `Client/General.js`.

---

## 7. Ghi chú từ lần quét

- **Kiểu repo**: Single project (tất cả file được gộp vào folder `Client/` để `clasp` quản lý tập trung).
- **Phụ thuộc đặc biệt**: Sử dụng library `LibLink` để quản lý các file ID và cấu hình tập trung.
- **Quy tắc đặt tên**: Các file backup có dạng `.backup-yyyy-mm-dd` được giữ lại để đối chiếu.
