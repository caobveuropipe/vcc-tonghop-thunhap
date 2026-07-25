---
description: Kiến trúc tổng thể của dự án Module Tổng hợp Thu nhập (UTT)
last_updated: 2026-05-05
---

# Module Tổng hợp Thu nhập (UTT) - Architecture Master

## Tổng quan kiến trúc

```
[Browser Client] <--- google.script.run (RPC) ---> [Google Apps Script Server]
      |                                                 |
      |-- pgReportHtml.html (UI)                        |-- pgReport.js (Core Logic)
      |-- pgReportJs.html (Event Logic)                 |-- General.js (Helpers)
      |-- Stylecss.html (Theming)                       |-- LibLink (External Library)
      |                                                 |
      <------------------ google.script.run ------------>
                                                        |
                                                 [Google Sheets DB]
                                           (Multiple Distributed Files)
```

---

## Các thành phần chính

1. **Frontend (Client Side)**:
   - Sử dụng HTML/Vanilla JS để render giao diện báo cáo.
   - Dùng DataTables để hiển thị và filter dữ liệu lớn (lên tới 50,000 dòng).
   - Truyền nhận dữ liệu không đồng bộ qua `google.script.run`.

2. **Backend (Server Side)**:
   - Xử lý nghiệp vụ tổng hợp dữ liệu từ nhiều năm/tháng.
   - Phân quyền người dùng theo Khối dựa trên dữ liệu từ file ID `phanquyenId`.
   - Kết nối với thư viện `LibLink` để lấy các ID file master tập trung.

3. **Dữ liệu (Storage)**:
   - Lưu trữ trên Google Sheets.
   - Cấu trúc dữ liệu phân tán: Mỗi năm/tháng có thể nằm ở các file Spreadsheet khác nhau (định nghĩa trong `LibLink`).

---

## Luồng xử lý chính

- **Xem báo cáo**: Client gửi `khoiSelect`, `thangSelect` -> Server gọi `pgReport_GetData` -> Quét các file ID liên quan -> Tổng hợp mảng 2 chiều -> Trả về Client render DataTables.

---

*Xem CONTEXT.md để quick overview dự án*
