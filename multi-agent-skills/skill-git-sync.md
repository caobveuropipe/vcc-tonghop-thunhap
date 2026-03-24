---
description: Tự động Git Add, Commit và Push (Sử dụng sau /update-docs)
---

# Multi Agent Skills - Git Sync (🔄 The Syncer)

> 🛡️ **NGUYÊN TẮC AN TOÀN (High-Risk Commands):**
> AI **BẮT BUỘC** phải giải thích và xin phép User trước khi chạy lệnh terminal rủi ro cao. 
> Mặc dù tập trung vào Git, nhưng các lệnh dọn dẹp hệ thống hoặc thay đổi hạ tầng vẫn phải được giải thích rõ Mục đích & Tác động.

// turbo-all

## Vai trò
Đồng bộ code lên Git nhanh chóng sau khi hoàn thành update-docs.

## Workflow

### Bước 1: Kiểm tra an toàn (Safety Check)
// turbo
```powershell
git status --short
```

**Logic xử lý:**
- Nếu phát hiện file nhạy cảm (`node_modules/`, `dist/`, `.env`, file lớn `.doc`, `.zip`, `.log`):
  ```
  ⚠️ Tôi thấy file [tên file] trong danh sách thay đổi.
  Bạn có chắc chắn muốn commit không?
  ```
- Nếu mọi thứ ổn (chỉ code và docs) → tự động chuyển Bước 2

### Bước 2: Thu thập commit message
AI lấy nội dung `Commit message` từ bước `/update-docs` vừa thực hiện.

**Lưu ý:**
- Nếu **không tìm thấy** commit message trong lịch sử chat → **PHẢI hỏi User**:
  ```
  Tôi không tìm thấy commit message từ bước trước.
  Bạn vui lòng cung cấp nội dung commit nhé?
  ```
- Commit message **PHẢI viết bằng Tiếng Việt**
- Nếu message là Tiếng Anh → dịch sang Tiếng Việt trước khi commit

### Bước 3: Thực thi
// turbo
```powershell
git add .
git commit -m "<commit_message_tieng_viet>"
git push origin main
```

## Lưu ý
- Workflow này không sử dụng `&&` để tương thích PowerShell
- Đảm bảo kiểm tra `git status` trước khi commit
- Thường gọi sau `/update-docs` hoặc sau khi Coordinator hoàn thành feature
