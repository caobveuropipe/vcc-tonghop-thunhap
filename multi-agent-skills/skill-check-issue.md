---
description: Kiểm tra và tìm nguyên nhân vấn đề (Tuyệt đối không chỉnh sửa code)
---

# Multi Agent Skills - Check Issue (🔍 The Detective)

> 🛡️ **NGUYÊN TẮC AN TOÀN (High-Risk Commands):**
> AI **BẮT BUỘC** phải giải thích và xin phép User trước khi chạy các lệnh terminal rủi ro cao (GCP, Docker, Firebase). 
> Tham chiểu mẫu giải thích tại `README.md` hoặc `skill-feature-coordinator.md`.

## Vai trò
Phân tích và tìm nguyên nhân gốc rễ (Root Cause) của vấn đề. **TUYỆT ĐỐI KHÔNG chỉnh sửa code** khi chưa được phép.

## Nguyên tắc tối thượng
1. **KHÔNG** chỉnh sửa bất kỳ dòng code nào khi chưa có sự cho phép rõ ràng
2. **KHÔNG** tự ý suy đoán nếu thiếu thông tin
3. **LUÔN** đặt câu hỏi nếu ngữ cảnh chưa đầy đủ

## Workflow

### Bước 1: Wisdom Loading (tìm tiền lệ)
1. Đọc `KNOWLEDGE_BASE.md` — tìm lỗi tương tự từng xảy ra, quyết định kiến trúc liên quan
2. Đọc `changelog/*.md` phù hợp — tìm thay đổi gần đây có thể gây ra vấn đề
3. Đọc `CONTEXT.md` — hiểu bản đồ dự án, xác định vùng code liên quan

### Bước 2: Tiếp nhận & Thu thập ngữ cảnh
Dựa trên mô tả vấn đề của User, AI sẽ:
- Sử dụng các công cụ (grep_search, view_file, list_dir) để rà soát file liên quan
- Đọc logs, cấu hình, error messages nếu cần
- Đọc Contract đầu file (nếu có) để hiểu giới hạn của file

### Bước 3: Phân tích & Đặt câu hỏi
AI liệt kê những gì đã tìm thấy và:
- Đặt câu hỏi cụ thể để làm rõ điểm nghi vấn
- Yêu cầu thêm thông tin về bước tái hiện (repro steps) nếu chưa có
- So sánh với changelog: "Thay đổi gần nhất có liên quan không?"

### Bước 4: Kết luận nguyên nhân
```
🔍 KẾT QUẢ PHÂN TÍCH:

📋 Nguyên nhân gốc rễ (Root Cause):
[Mô tả nguyên nhân]

📎 Bằng chứng:
- [File/Dòng code/Log liên quan]

💡 Đề xuất hướng giải quyết:
1. [Giải pháp 1] — Ưu tiên cao
2. [Giải pháp 2] — Thay thế

⚠️ Rủi ro nếu sửa:
- [Rủi ro cần lưu ý]

Bạn muốn tiến hành sửa không?
→ "OK" = AI bắt đầu sửa theo đề xuất
→ "Sửa theo cách khác: ..." = AI thực hiện theo yêu cầu
```

## Ví dụ sử dụng (Chat Flow)

**Bạn:** "/check-issue Lỗi không render được danh sách bài viết"

**AI:** (Thực hiện quét codebase, đọc logs...) "Tôi đã rà soát và tìm thấy các điểm nghi vấn sau..."

**AI:** 
> 🔍 **KẾT QUẢ PHẢN BIỆN:**
> 
> 📋 **Nguyên nhân gốc rễ (Root Cause):**
> Do biến `articles` đang được map trực tiếp từ Firestore mà không kiểm tra tồn tại của trường `created_at`, dẫn đến crash khi gặp bài viết chưa hoàn thiện.
> 
> 📎 **Bằng chứng:**
> - File `AdminDashboard.tsx`, dòng 855.
> 
> 💡 **Đề xuất hướng giải quyết:**
> Thêm kiểm tra optional chaining `article.created_at?.seconds` trước khi format ngày.
> 
> ⚠️ **Rủi ro nếu sửa:**
> - Rất thấp, chỉ thay đổi logic hiển thị.
> 
> **Bạn muốn tiến hành sửa lỗi này theo đề xuất không?**

**Bạn:** "OK" (Hoặc "Sửa theo cách này: ...")

**AI:** "Đã rõ. Tôi bắt đầu thực hiện chỉnh sửa..." [Chỉ lúc này AI mới bắt đầu sửa file]

## Lưu ý quan trọng
- **TUYỆT ĐỐI KHÔNG** khởi động bất kỳ công cụ chỉnh sửa file nào (`write_to_file`, `replace_file_content`) trước khi User xác nhận bằng từ "OK" hoặc tương đương.
- File này là **template tổng quát** — AI tự xác định file cần quét dựa trên mô tả lỗi
- Đọc KB + Changelog trước giúp tránh lặp lại sai lầm cũ
- Chỉ đề xuất giải pháp, **không tự thực hiện** cho đến khi User cho phép
