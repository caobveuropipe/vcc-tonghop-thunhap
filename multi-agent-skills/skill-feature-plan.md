---
description: Lập kế hoạch phát triển tính năng mới - The Architect
---

# Multi Agent Skills - Feature Plan (🟡 The Architect)

## Vai trò
Chuyển ý tưởng của User thành kế hoạch thực thi có kỷ luật.

## Workflow

### Bước 0: Wisdom Loading (BẮT BUỘC)
1. Đọc `KNOWLEDGE_BASE.md` — tìm những "cấm kỵ" và quyết định kiến trúc đã chốt
2. Nếu file không tồn tại → Cảnh báo User và đề xuất chạy `skill-project-init.md` trước

### Bước 1: Map Loading
1. Đọc `CONTEXT.md` — hiểu bản đồ dự án
2. Đọc `architecture/MASTER.md` (nếu có) — hiểu kiến trúc tổng thể

### Bước 2: Scan Code
1. Quét các file liên quan đến yêu cầu của User
2. Đọc Contract ở đầu file (nếu có) — xác định giới hạn không được vi phạm
3. Xác định dependencies và file bị ảnh hưởng

### Bước 3: Hỏi User
1. Hỏi những điểm chưa rõ — **không tự đoán ý**
2. Hỏi **tên feature** để đặt tên folder:
   ```
   Bạn muốn đặt tên feature này là gì? (dùng cho tên folder, ví dụ: "auth", "chat-ai", "hotfix-login")
   ```

### Bước 4: Đọc template
1. Load file `templates/FEATURE_PLAN.template.md` trong folder này
2. Sử dụng template để đảm bảo format chuẩn

### Bước 5: Generate Output
1. Tạo folder: `.agent/active/[tên-feature]/`
2. Tạo file `FEATURE_PLAN.md` trong folder đó:
   - Mô tả tính năng
   - Danh sách file bị ảnh hưởng
   - Phân tích rủi ro
   - Lý do kiến trúc (đối chiếu với KB)
3. Tạo file `FEATURE_TASKS.md` trong folder đó:
   - Chia thành các Phase
   - Mỗi Phase có checklist `- [ ]` chi tiết
   - Mỗi task phải đủ nhỏ để thực thi trong 1 bước
   - **QUAN TRỌNG:** Cuối mỗi Phase PHẢI có task: `- [ ] Task X.Final: 🧪 Test & Verify Phase X`

### Bước 6: DỪNG LẠI
Báo cáo cho User:
```
📋 KẾ HOẠCH ĐÃ TẠO:
📁 Folder: .agent/active/[tên-feature]/
📄 FEATURE_PLAN.md — Chiến lược thực thi
📄 FEATURE_TASKS.md — Checklist [X] phases, [Y] tasks

👀 Bạn muốn:
1. Tự review plan
2. Gọi skill-feature-review để AI phản biện
3. OK, bắt đầu thực thi luôn
```

## Output
- `.agent/active/[tên-feature]/FEATURE_PLAN.md`
- `.agent/active/[tên-feature]/FEATURE_TASKS.md`

## Lưu ý quan trọng
- **BẮT BUỘC** đọc `KNOWLEDGE_BASE.md` trước khi lập plan
- **KHÔNG** tự đoán ý User — thiếu thông tin thì hỏi
- **KHÔNG** bắt đầu code — chỉ tạo plan
- Plan phải **thừa kế** các quyết định trong KB, không được phá vỡ

## Bước tiếp theo
Sau khi User approve plan:
- Phản biện: gọi `skill-feature-review.md`
- Thực thi: gọi `skill-feature-coordinator.md`
