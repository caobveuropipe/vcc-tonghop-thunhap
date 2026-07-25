---
description: Kiểm tra và tìm nguyên nhân vấn đề (Tuyệt đối không chỉnh sửa code)
---

# /check-issue - Phân tích & Tìm nguyên nhân gốc rễ

Workflow này được sử dụng khi có một vấn đề phát sinh cần tìm nguyên nhân mà không được phép can thiệp vào code.

## Nguyên tắc tối thượng
1. **KHÔNG** chỉnh sửa bất kỳ dòng code nào khi chưa có sự cho phép rõ ràng từ người dùng.
2. **KHÔNG** tự ý suy đoán nếu thiếu thông tin.
3. **LUÔN** đặt câu hỏi nếu ngữ cảnh chưa đầy đủ hoặc mơ hồ.

## Các bước thực hiện

### Bước 1: Tiếp nhận & Thu thập ngữ cảnh
Dựa trên mô tả vấn đề của bạn, AI sẽ:
- Sử dụng các công cụ (grep_search, view_file, list_dir) để rà soát các file liên quan.
- Đọc logs (nếu có) hoặc cấu hình trong `appsscript.json`.
- Tập trung vào các file chính trong `Client/`: `pgReport.js`, `pgReportJs.html`, `General.js`.

### Bước 2: Phân tích & Đặt câu hỏi
AI sẽ liệt kê những gì đã tìm thấy và:
- Đặt các câu hỏi cụ thể để làm rõ các điểm nghi vấn.
- Yêu cầu thêm thông tin về dữ liệu trong Google Sheets nếu cần.

### Bước 3: Kết luận nguyên nhân
- Sau khi đã đủ thông tin, AI sẽ trình bày nguyên nhân gốc rễ (root cause).
- Đề xuất hướng giải quyết (chỉ đề xuất, không thực hiện).

---
**Lưu ý cho AI:** Nếu bạn đang thực hiện workflow này, hãy bắt đầu bằng việc chào người dùng và hỏi xem họ có thể cung cấp thêm chi tiết nào về vấn đề đang gặp phải không (nếu thông tin ban đầu chưa đủ).
