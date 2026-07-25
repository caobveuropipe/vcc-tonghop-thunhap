# .agent/KNOWLEDGE_BASE.md - Bộ não của dự án Module Tổng hợp Thu nhập (UTT)

Lưu trữ những **quyết định kiến trúc** quan trọng và **lý do chiến lược** của dự án.

> ⚠️ **QUY TẮC GHI:**
> - Chỉ ghi quyết định kiến trúc và lý do chiến lược (high-level decisions)
> - Tuyệt đối tránh liệt kê tính năng, changelog chi tiết, hoặc mô tả cấu hình thuần túy
> - Mỗi dòng phải trả lời được câu hỏi: "Tại sao chúng ta quyết định làm vậy?"

---

## Initial Decisions From Repo Scan

- [2026-05-05] Sử dụng cấu trúc dự án đơn (Single Project) đặt trong thư mục `Client/` để quản lý qua `clasp`. Why: Tối ưu hóa việc đồng bộ và quản lý mã nguồn trong môi trường Google Apps Script.
- [2026-05-05] Tích hợp thư viện `LibLink` để quản lý tập trung các ID file Spreadsheet. Why: Giúp hệ thống linh hoạt khi cần thay đổi hoặc mở rộng các file lưu trữ dữ liệu theo năm/tháng mà không cần sửa code logic chính.
- [2026-05-05] Sử dụng DataTables.js để xử lý hiển thị dữ liệu lớn (lên tới 50,000 dòng). Why: Đảm bảo hiệu năng trình duyệt và trải nghiệm người dùng khi xem báo cáo tổng hợp quy mô lớn.

---

## Ongoing Decisions

(Chưa có quyết định mới)
