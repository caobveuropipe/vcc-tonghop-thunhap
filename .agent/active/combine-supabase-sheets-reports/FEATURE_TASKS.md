# FEATURE TASKS: Kết hợp Supabase với Google Sheets khi lấy dữ liệu ra báo cáo

Danh sách các tác vụ cần thực hiện:

- [ ] Chốt phương án thiết kế phân luồng (Hybrid) với User.
- [ ] Thêm endpoint API mới `/api/snapshots/employees-detail` trên Backend của `Module_NhanSu_moi` để trả về chi tiết thông tin nhân sự đã chốt.
- [ ] Khai báo endpoint mới trong `General.js` của `Module_TongHopTn_TheoChuanHoa`.
- [ ] Viết hàm `getDataStaffDetailFromAPI` trong `pgReport.js` để gọi API và lấy dữ liệu nhân sự snapshot qua Cloud Run.
- [ ] Chỉnh sửa hàm `pgReport_GetData` trong `pgReport.js` để thực hiện phân luồng kỳ lương ($\ge$ T6.2026 gọi API, < T6.2026 đọc file Sheets).
- [ ] Chạy thử nghiệm xuất báo cáo và đối chiếu kết quả.
