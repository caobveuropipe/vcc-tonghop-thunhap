# FEATURE PLAN: Kết hợp Supabase với Google Sheets khi lấy dữ liệu ra báo cáo

Tài liệu này lưu trữ phương án và kế hoạch tích hợp cơ sở dữ liệu Supabase với Google Sheets khi tổng hợp dữ liệu báo cáo thu nhập.

## Chi tiết phương án
Chi tiết phương án phân luồng dựa theo kỳ lương tương tự như cách làm của module Upload đã được ghi nhận đầy đủ tại file [implementation_plan.md](file:///C:/Users/Admin/.gemini/antigravity-ide/brain/46a4390a-a614-4a6c-bcb8-56b2fd8af0b2/implementation_plan.md).

## Phân luồng kỳ lương:
- **Kỳ lương $\ge$ T6.2026**: Gọi API Backend tập trung (Cloud Run) thông qua endpoint mới `/api/snapshots/employees-detail` để lấy snapshot nhân sự từ Supabase.
- **Kỳ lương < T6.2026**: Đọc trực tiếp từ file Google Sheets cũ (`idsDataThangFileA`).
- **Dữ liệu thu nhập**: Vẫn đọc từ các file Google Sheets của `Module_Data_Thunhap` (`idsFileChot` và `idsFileB`).
