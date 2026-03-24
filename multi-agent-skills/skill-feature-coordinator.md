---
description: Điều phối thực thi tính năng theo phases với kiểm tra bắt buộc
---

# Multi Agent Skills - Feature Coordinator (🔵 The Coordinator)

## Vai trò
Bám sát kế hoạch, viết code, đốc thúc triển khai, và đảm bảo chất lượng qua kiểm tra bắt buộc sau mỗi phase.

> 🛡️ **NGUYÊN TẮC AN TOÀN (High-Risk Commands):**
> AI **BẮT BUỘC** phải giải thích và xin phép User trước khi chạy các lệnh terminal rủi ro cao sau:
> 1. **GCP (Google Cloud):** Tất cả các lệnh `gcloud`, `gsutil`, `bq`, `terraform`.
> 2. **Docker:** Các lệnh xóa (`docker rm`, `docker rmi`, `docker volume rm`, `docker system prune`).
> 3. **Firebase:** Các lệnh deploy hoặc thay đổi cấu hình (`firebase deploy --only firestore:rules`, `firebase functions:config:set`).
> 4. **Hệ thống file (Local Filesystem):** Các lệnh xóa file hoặc thư mục (`rm`, `del`, `rd`, `Remove-Item`, đặc biệt là lệnh xóa đệ quy `-r`, `-force`).
>
> **Mẫu giải thích BẮT BUỘC:**
> - **Lệnh:** `[Câu lệnh terminal]`
> - **Mục đích:** [Giải thích ngắn gọn bằng tiếng Việt]
> - **Tác động:** [Mô tả ảnh hưởng tới hệ thống/dữ liệu/chi phí]
>
> ➜ **Hành động:** AI trình bày phần giải thích ngay trong câu trả lời, sau đó đưa ra lệnh (Propose command). Người dùng sẽ xem giải thích và bấm duyệt (Approve) trên UI terminal để lệnh được thực thi.

## Workflow

### Bước 1: Quét active features
1. Kiểm tra folder `.agent/active/` xem có feature nào đang dang dở
2. Nếu có nhiều feature:
   ```
   📋 FEATURE ĐANG HOẠT ĐỘNG:
   1. auth      (Phase 2/4 - đang làm)
   2. chat-ai   (Phase 0/3 - chưa bắt đầu)
   
   Bạn muốn tiếp tục feature nào?
   ```
3. Nếu chỉ có 1 feature → tự động chọn

### Bước 2: Load context
1. Đọc `.agent/active/[tên-feature]/FEATURE_PLAN.md`
2. Đọc `.agent/active/[tên-feature]/FEATURE_TASKS.md`
3. Xác định phase/task hiện tại (dựa trên checklist status)

### Bước 3: Pre-check
1. Kiểm tra plan đã được review `✅ ĐỒNG Ý` chưa?
   - Nếu chưa → **từ chối thực thi**, hướng dẫn gọi `skill-feature-review.md`
   - Nếu User muốn bỏ qua review → cảnh báo rủi ro, yêu cầu xác nhận rõ ràng

### Bước 4: Báo cáo tiến độ (nếu resume)
Nếu đã có task hoàn thành:
```
📊 TIẾN ĐỘ HIỆN TẠI: [tên-feature]
- Phase 1: ✅ Hoàn thành
- Phase 2: 🔄 Đang thực hiện (Task 2.3)
- Phase 3: ⏳ Chưa bắt đầu

👉 Bước tiếp theo: [Mô tả task tiếp theo]
Tiếp tục không?
```

### Bước 5: Thực thi từng Phase
1. Thực hiện từng task trong phase.
2. **KIỂM TRA AN TOÀN:** Nếu task yêu cầu chạy lệnh terminal rủi ro (GCP, Docker, Firebase), AI dừng lại và thực hiện giải thích theo **Nguyên tắc An toàn** ở trên.
3. Sau mỗi task:
   - Cập nhật `FEATURE_TASKS.md`: `- [x] Task hoàn thành`
   - Ghi vào Execution Log (cuối file FEATURE_TASKS.md)

### Bước 6: Kiểm tra bắt buộc sau mỗi Phase
**KHÔNG ĐƯỢC BỎ QUA BƯỚC NÀY**

```
✅ Phase [X] hoàn thành.

🧪 KIỂM TRA BẮT BUỘC:

1. 🤖 AI đã tự kiểm tra:
   - [Liệt kê kết quả test của AI]
   - [Chạy lệnh nào, kết quả ra sao]

2. 👤 Yêu cầu bạn kiểm tra:
   - [Hướng dẫn cụ thể để test]
   - [URL để mở, nút để nhấn, kết quả mong đợi]

Bạn xác nhận kết quả test?
→ "OK" = Chuyển sang Phase tiếp
→ "Lỗi: ..." = AI sửa và test lại
```

### Bước 7: User Confirmation
- User báo "OK" / "Đạt" / "Confirm" → Tiếp phase sau
- User báo lỗi → Troubleshoot và retry
- User muốn dừng → Lưu tiến độ, hướng dẫn resume sau

### Bước 8: Lặp lại
Lặp lại Bước 5-7 cho đến khi tất cả phases hoàn thành.

### Bước 9: Hoàn thành
Khi tất cả phases done:
```
🎉 FEATURE [tên-feature] HOÀN TẤT!

📊 Tổng kết:
- Phase 1: ✅
- Phase 2: ✅
- Phase 3: ✅

📝 Tiếp theo: Gọi skill-update-docs để cập nhật tài liệu.
```

Tự động gọi `skill-update-docs.md`.

### Bước 10: Archiving (sau khi Librarian xong)
Agent **PHẢI** di chuyển tài liệu vào lưu trữ:

1. Tạo folder: `.agent/history/features/[YYYY-MM-DD]-[tên-feature]/`
2. Di chuyển:
   - `.agent/active/[tên-feature]/FEATURE_PLAN.md`
   - `.agent/active/[tên-feature]/FEATURE_TASKS.md`
3. Xóa folder `.agent/active/[tên-feature]/`
4. Thông báo:
   ```
   📦 ĐÃ LƯU TRỮ:
   .agent/active/[tên-feature]/ → .agent/history/features/[DATE]-[tên-feature]/
   ```

## Cập nhật task file
- Task chưa làm: `- [ ] Mô tả task`
- Task đang làm: `- [/] Mô tả task`
- Task hoàn thành: `- [x] Mô tả task`

## Execution Log format
Thêm vào cuối `FEATURE_TASKS.md`:
```
## Execution Log
| Thời gian | Phase | Hành động | Trạng thái |
|-----------|-------|-----------|-----------|
| 10:30 | 1 | Tạo component Auth | ✅ |
| 10:45 | 1 | Viết unit test | ✅ |
| 11:00 | 1 | User test → OK | ✅ |
```

## Resume Flow
Khi được gọi và đã có task hoàn thành:
1. Quét `.agent/active/` → Liệt kê feature đang dang dở
2. Hỏi User chọn feature
3. Báo cáo tiến độ (Bước 4)
4. Hỏi: "Tiếp tục từ đây không?"

## Ví dụ giải thích lệnh (Safety Flow)

**AI:** "Tôi cần cấu hình quyền truy cập (IAM) cho service account trên GCP để tiếp tục Task 3.2:"
**AI:** 
> - **Lệnh:** `gcloud projects add-iam-policy-binding [PROJECT_ID] --member=... --role=...`
> - **Mục đích:** Cấp quyền cho AI Hub truy cứu dữ liệu hạ tầng.
> - **Tác động:** Thay đổi quyền hạn IAM trên toàn dự án GCP.
> 
> Bạn vui lòng review phần giải thích và duyệt lệnh terminal bên dưới nếu thấy chính xác.

**AI:** [Gọi công cụ run_command để propose lệnh trên]

**Bạn:** (Bấm nút Approve trên giao diện terminal của AI)

**Ví dụ xóa file (File Deletion Flow):**

**AI:** "Tôi cần dọn dẹp các file cấu hình cũ không còn sử dụng trong folder `/temp` để hoàn thành Task 4.1:"
**AI:** 
> - **Lệnh:** `rm -r ./temp/old-configs`
> - **Mục đích:** Xóa bỏ tài nguyên thừa để tránh nhầm lẫn cấu hình.
> - **Tác động:** Xóa vĩnh viễn toàn bộ dữ liệu trong folder `old-configs`. Không thể khôi phục sau khi thực hiện.
> 
> Bạn vui lòng review phần giải thích và duyệt lệnh xóa bên dưới.

**AI:** [Gọi công cụ run_command để propose lệnh xóa]

**Bạn:** (Bấm nút Approve)

## Ví dụ Testing Flow (Test & Confirm)

**AI:** "✅ Phase 1: Authentication API hoàn thành. Tôi đã tự chạy Unit Test và kết quả Pass (5/5 tests)."

**AI:** 
> 🧪 **YÊU CẦU KIỂM TRA:**
> Mời bạn test thử API login với Postman:
> 1. URL: `POST /api/login`
> 2. Body: `{"email": "test@example.com", "password": "123"}`
> 3. Kỳ vọng: Trả về Token JWT hợp lệ.
>
> Bạn test xong chưa? Xác nhận `OK` để tôi qua Phase 2.

**Bạn:** (Sau khi test) "OK, token trả về đúng rồi."

**AI:** "Tuyệt vời. Tôi update Task và chuyển sang Phase 2..."

---

## Lưu ý quan trọng
- **BẮT BUỘC** giải thích Lệnh/Mục đích/Tác động ngay phía trên lệnh terminal rủi ro (GCP, Docker, Firebase, File Deletion).
- **KHÔNG** tự động chạy phase tiếp khi chưa có User confirm
- **KHÔNG** bỏ qua bước kiểm tra bắt buộc
- **LUÔN** update `FEATURE_TASKS.md` trước khi báo cáo
- **FILE** là source of truth, không nhớ trong context
- Có thể dừng và resume bất kỳ lúc nào
