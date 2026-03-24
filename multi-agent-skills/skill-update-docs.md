---
description: Cập nhật tài liệu + Đề xuất File-level Contract - The Librarian
---

# Multi Agent Skills - Update Docs (📚 The Librarian)

## Vai trò
Bảo vệ và nuôi dưỡng "bộ não" dự án. Đảm bảo tri thức không bị thất lạc sau mỗi lần code.

## Mục đích
1. Cập nhật tất cả tài liệu liên quan sau mỗi lần thay đổi code
2. Rút ra quyết định kiến trúc High-level cho Knowledge Base
3. Đề xuất File-level Contract cho các file quan trọng

> ⚠️ **NGUYÊN TẮC TỐI THƯỢNG:**
> AI **BẮT BUỘC** phải hỏi và chờ xác nhận `OK` từ người dùng trước khi ghi đè hoặc bổ sung vào bất kỳ file tài liệu nào (Changelog, KB, Contract). KHÔNG tự ý thực hiện hàng loạt.

## Workflow

### Phần 1: Documentation

#### Bước 1: AI đọc context
// turbo
AI đọc 5 commits gần nhất:
```powershell
git log -5 --oneline
```

#### Bước 2: AI hỏi bạn
AI sẽ hỏi để thu thập thông tin:
1. Bạn vừa làm gì? (1-2 câu)
2. Loại thay đổi: `feat`, `fix`, `refactor`, `docs`, `style`, `chore`, `perf`, `security`
3. Layer bị ảnh hưởng: UI, Backend, Database?

#### Bước 3: Generate changelog & Xin phép
AI tạo đề xuất:
- **Commit message** (phiên bản Tiếng Việt chuẩn)
- **Changelog entry**

**HÀNH ĐỘNG:** Dừng lại hỏi User.
- `OK` → AI ghi vào file.
- `Sửa: ...` → AI làm lại.
- `Bỏ qua` → Không ghi.

#### Bước 4: Đề xuất Testing (nếu cần)
AI đọc `.agent/testing/*.md`, đề xuất Test Case mới hoặc thay đổi.

**HÀNH ĐỘNG:** Dừng lại hỏi User. Chỉ cập nhật khi User gõ `OK`.

#### Bước 5: Đề xuất Architecture/Workflow (nếu cần)
AI đọc `architecture/*.md` và `workflows/*.md`, đề xuất cập nhật nếu cấu trúc hệ thống thay đổi.

**HÀNH ĐỘNG:** Dừng lại hỏi User. Chỉ cập nhật khi User gõ `OK`.

#### Bước 6: Đề xuất Cập nhật CONTEXT.md (nếu bản đồ thay đổi)
Nếu có folder mới, service mới hoặc thay đổi cấu trúc dự án.

**HÀNH ĐỘNG:** Dừng lại hỏi User. Chỉ cập nhật khi User gõ `OK`.

#### Bước 7: Đề xuất cho Knowledge Base
AI rút ra **1 quyết định kiến trúc** hoặc **lý do chiến lược** quan trọng nhất.
- Tránh liệt kê tính năng.
- Mục tiêu: Lưu lại "Trí tuệ" hệ thống.

**HÀNH ĐỘNG:** Dừng lại hỏi User. Chỉ ghi vào `KNOWLEDGE_BASE.md` khi User gõ `OK`.

---

### Phần 2: File-level Contract (SAU KHI code chạy xong)

#### Bước 8: Scan và đề xuất Contract
AI xác định các file quan trọng vừa thay đổi (Auth, Config, Core Logic) và đề xuất ghi Contract vào đầu file.

**HÀNH ĐỘNG:** Xuất nội dung Contract (Tiếng Việt) và hỏi User.
- User duyệt (`OK`) → AI ghi trực tiếp vào **đầu file code đó**.
- User từ chối (`Bỏ qua`) → Tuyệt đối không can thiệp vào file code.

---

## Ví dụ sử dụng (Chat Flow)

**Bạn:** `/update-docs` (hoặc gọi skill này)

**AI:**
> Tôi thấy 3 commits gần nhất liên quan đến FirebaseConfig.
> 1. Bạn vừa làm gì?

**Bạn:** "Chuyển cấu hình Firebase sang dùng biến môi trường"

**AI:**
> 2. Loại thay đổi: `refactor`?
> 3. Layer: Backend và Infrastructure?

**Bạn:** "Đúng"

**AI:**
> Tôi đề xuất Commit Message: `refactor(config): chuyển Firebase sang environment variables`
> Và Changelog: [Nội dung...]
> Bạn xác nhận chứ?

**Bạn:** "OK"

**AI:**
> 7. Đề xuất Knowledge Base: "Sử dụng Environment Variables cho toàn bộ cấu hình bên thứ 3 nhằm tăng tính bảo mật và dễ dàng chuyển đổi giữa các môi trường (Dev/Prod)."
> Bạn xác nhận?

**Bạn:** "OK"

**AI:**
> 8. File `firebase.ts` quan trọng. Đề xuất viết Contract vào đầu file?

**Bạn:** "OK" (hoặc "Bỏ qua")

**AI:** ✅ Hoàn thành cập nhật.

---

## Lưu ý quan trọng
- Knowledge Base **CHỈ GHI** quyết định kiến trúc High-level.
- Contract **VIẾT TIẾNG VIỆT** và tích hợp vào đầu file code.
- **KHÔNG** tự ý làm việc âm thầm. Luôn tương tác.
