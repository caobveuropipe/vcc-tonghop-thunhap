---
description: Hệ thống Multi Agent Skills - Quản lý vòng đời phát triển tính năng
---

# Multi Agent Skills (MAS)

Hệ thống skill-based hỗ trợ AI Agent quản lý vòng đời phát triển tính năng cho dự án.

## 📦 Đây là Template

Copy toàn bộ folder `multi-agent-skills` vào `.agent/workflows/` của dự án cần sử dụng.

## Cấu trúc

```
multi-agent-skills/
├── README.md                          # File này
├── skill-project-init.md              # 🟢 Khởi tạo dự án
├── skill-feature-plan.md              # 🟡 Lập kế hoạch
├── skill-feature-review.md            # 🔴 Phản biện kế hoạch
├── skill-feature-coordinator.md       # 🟣 Điều phối thực thi
├── skill-check-issue.md               # 🔍 Tìm nguyên nhân lỗi
├── skill-update-docs.md               # 📚 Cập nhật tài liệu
├── skill-git-sync.md                  # 🔄 Đồng bộ Git
└── templates/                         # Mẫu file .md
```

## Cách sử dụng

### Cách gọi:
```
Yêu cầu AI: "Đọc .agent/workflows/multi-agent-skills/skill-feature-plan.md và thực hiện"
```

### Flow phát triển tính năng:
```
skill-feature-plan → skill-feature-review (tùy chọn) → skill-feature-coordinator → skill-update-docs → skill-git-sync
```

### Flow sửa lỗi / maintain:
```
skill-check-issue → sửa code → skill-update-docs → skill-git-sync
```

### Flow khởi tạo dự án mới:
```
skill-project-init
```

## Nguyên tắc

1.  **File-based state** - `.agent/active/[tên-feature]/FEATURE_TASKS.md` là source of truth
2.  **User confirm** - Không tự động sang phase tiếp khi chưa confirm
3.  **Test bắt buộc** - Mỗi phase: AI test → User test → Confirm
4.  **Resume support** - Có thể dừng và tiếp tục bất kỳ lúc nào
5.  **Multi-feature** - Mỗi feature có folder riêng, không bị lẫn
6.  **Archiving** - Hoàn thành → di chuyển vào `.agent/history/features/`
7.  **🛡️ An toàn Terminal** - BẮT BUỘC giải thích Lệnh/Mục đích/Tác động trước khi chạy các lệnh rủi ro (GCP, Docker, Firebase).

## Vai trò các Agent

| Agent | Vai trò | Nguyên tắc |
|-------|---------|----------|
| 🟢 Scout | Khởi tạo bộ não dự án | Quét → Hỏi → Tạo từ template |
| 🟡 Architect | Lập kế hoạch có kỷ luật | Đọc KB trước → Hỏi trước khi đoán |
| 🔴 Reviewer | Phản biện thẳng thắn | Không tự sửa, chỉ đề xuất |
| 🟣 Coordinator | Code + đốc thúc | Bám checklist, dừng đúng lúc |
| 🔍 Detective | Tìm nguyên nhân lỗi | Không sửa code khi chưa được phép |
| 📚 Librarian | Nuôi dưỡng bộ não | KB = High-level Decision only |
| 🔄 Syncer | Đồng bộ Git | Safety check trước, commit tiếng Việt |
