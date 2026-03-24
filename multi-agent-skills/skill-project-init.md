---
description: Khởi tạo bộ não cho dự án mới - Quét repo và tạo bộ khung .agent
---

# Multi Agent Skills - Project Init (🟢 The Scout)

## Vai trò
Khởi tạo "bộ não" cho dự án mới bằng cách quét codebase, xác định tech stack, và tạo bộ khung `.agent/` phù hợp.

## Workflow

### Bước 1: Quét dự án
1. Scan cấu trúc thư mục dự án
2. Tìm các file đặc trưng:
   - `package.json`, `requirements.txt`, `go.mod` → Ngôn ngữ/Framework
   - `Dockerfile`, `docker-compose.yml` → Containerization
   - `.github/workflows/*.yml` → CI/CD
   - `firebase.json`, `.firebaserc` → Firebase
   - `nginx.conf` → Reverse Proxy
   - `deploy.ps1`, `deploy.sh` → Deployment scripts
3. Xác định tech stack: Frontend, Backend, Database, Auth, Infrastructure
4. **Kiểm tra Git:** Chạy `git remote -v` để xác định dự án đã kết nối GitHub/GitLab chưa.

### Bước 2: Đọc templates
1. Load các file trong folder `templates/` (cùng thư mục)
2. Chuẩn bị danh sách file có thể tạo

### Bước 3: Đề xuất và hỏi User
Dựa trên kết quả quét, đề xuất danh sách file cần tạo:

```
🔍 KẾT QUẢ QUÉT DỰ ÁN:
Tech stack: [Liệt kê tech stack phát hiện được]
Git Status: [✅ Đã kết nối: URL / ⚠️ CẢNH BÁO: Chưa tìm thấy Remote Origin]

📋 ĐỀ XUẤT TÀO:
✅ CONTEXT.md                        (BẮT BUỘC - Bản đồ dự án)
✅ KNOWLEDGE_BASE.md                 (BẮT BUỘC - Bộ não dự án)
❓ changelog/CHANGELOG-UI.md         (Có frontend → Nên có)
❓ changelog/CHANGELOG-BACKEND.md    (Có backend → Nên có)
❓ changelog/CHANGELOG-DATABASE.md   (Có database → Nên có)
❓ architecture/MASTER.md            (Dự án phức tạp → Nên có)
❓ testing/                          (Có CI/CD → Nên có test cases)
❓ workflows/update-docs.md          (Duy trì tài liệu → Nên có)
❓ planning/roadmap.md               (Dự án dài hạn → Nên có)

Bạn xác nhận những mục nào cần tạo?
```

> ⚠️ **Nếu Git Status là CẢNH BÁO:** AI phải hỏi: *"Dự án chưa có Remote Origin để đồng bộ CI/CD. Bạn có muốn tôi thiết lập `git remote add origin [URL]` ngay không? Hãy cho tôi xin URL repo GitHub của bạn."*

> 💡 **Lưu ý:** Danh sách ❓ sẽ tự điều chỉnh theo tech stack. Ví dụ: dự án không có backend sẽ không đề xuất `CHANGELOG-BACKEND.md`.

### Bước 4: Tạo file từ template
1. Dựa trên xác nhận của User, tạo các file từ template
2. Điền thông tin đã quét được vào các file (tech stack, tên dự án, cấu trúc thư mục...)
3. Tạo các folder cần thiết: `changelog/`, `architecture/`, `testing/`, `planning/`

### Bước 5: Thiết lập Librarian
1. Hướng dẫn User cách gọi `skill-update-docs.md` sau mỗi lần code
2. Ghi dòng đầu tiên vào `KNOWLEDGE_BASE.md`:
   ```
   - [YYYY-MM-DD]: Khởi tạo hệ thống quản trị tri thức cho dự án [tên], áp dụng mô hình Multi Agent Skills.
   ```

## Output
- Bộ khung `.agent/` phù hợp với dự án cụ thể
- `CONTEXT.md` đã điền thông tin
- `KNOWLEDGE_BASE.md` đã ghi dòng đầu tiên

## Bước tiếp theo
Hướng dẫn User:
- Phát triển tính năng: gọi `skill-feature-plan.md`
- Sau mỗi lần code: gọi `skill-update-docs.md`
