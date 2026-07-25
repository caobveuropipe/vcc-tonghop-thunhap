---
description: Lập kế hoạch phát triển tính năng mới - The Architect
---

# Multi Agent Skills - Feature Plan (🟡 The Architect)

## Vai trò
Chuyển ý tưởng của User thành kế hoạch thực thi có kỷ luật.

## Workflow

### Bước 0: Wisdom Loading (BẮT BUỘC)
1. Đọc `KNOWLEDGE_BASE.md` — tìm những "cấm kỵ" và quyết định kiến trúc đã chốt
2. Nếu file không tồn tại → Cảnh báo User và đề xuất chạy `project-init` trước

### Bước 1: Map Loading
1. Đọc `CONTEXT.md` — hiểu bản đồ dự án
2. Đọc `architecture/MASTER.md` — hiểu kiến trúc tổng thể

### Bước 2: Scan Code
1. Quét các file liên quan đến yêu cầu của User trong folder `Client/`
2. Xác định dependencies (LibLink, Advanced Services) và file bị ảnh hưởng

### Bước 3: Hỏi User
1. Hỏi những điểm chưa rõ — **không tự đoán ý**
2. Hỏi **tên feature** để đặt tên folder (ví dụ: "fix-calc-logic", "add-report-column")

### Bước 4: Đọc template
1. Load file template từ `.agent/skills/templates/`

### Bước 5: Generate Output
1. Tạo folder: `.agent/active/[tên-feature]/`
2. Tạo file `FEATURE_PLAN.md` và `FEATURE_TASKS.md` trong folder đó.

### Bước 6: DỪNG LẠI
Báo cáo cho User kết quả tạo plan và chờ bước tiếp theo.

## Output
- `.agent/active/[tên-feature]/FEATURE_PLAN.md`
- `.agent/active/[tên-feature]/FEATURE_TASKS.md`

## Lưu ý quan trọng
- **BẮT BUỘC** đọc `KNOWLEDGE_BASE.md` trước khi lập plan
- Plan phải **thừa kế** các quyết định trong KB, không được phá vỡ
- Với dự án GAS, cần đặc biệt lưu ý đến `clasp push` và `script limit`.

## Bước tiếp theo
Sau khi User approve plan:
- Phản biện: gọi skill `feature-review`
- Thực thi: gọi skill `feature-coordinator`
