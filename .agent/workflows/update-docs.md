---
description: Workflow tự động cập nhật tài liệu sau mỗi lần code
---

# Workflow: Cập nhật tài liệu

Sau mỗi lần hoàn thành một tính năng hoặc sửa lỗi, hãy chạy skill sau để đồng bộ hóa `CHANGELOG` và `CONTEXT.md`.

## Cách thực hiện:

1. Sử dụng skill `update-docs` (`.agent/skills/update-docs/SKILL.md`).
2. Thực thi skill này để AI tự động quét các thay đổi gần nhất và cập nhật vào các file tài liệu tương ứng.

> 💡 **Mẹo:** Bạn có thể nhắc AI: "Cập nhật tài liệu dự án" sau mỗi lần hoàn thành task lớn.
