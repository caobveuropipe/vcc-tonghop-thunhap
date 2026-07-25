---
description: Checklist kiểm tra quy trình tính lương (modal_dataluong_3.html)
---

# 📋 CHECKLIST KIỂM TRA QUY TRÌNH TÍNH LƯƠNG

> **Mục đích:** Đảm bảo logic tính toán và UI của module lương hoạt động chính xác sau mỗi lần cập nhật.
> **File chính:** `client/modal_dataluong_3.html`

---

## 🔧 CÁC QUY TRÌNH CẦN KIỂM TRA

### 1️⃣ QUY TRÌNH TÍNH LƯƠNG MỚI (Tháng chưa có data)
| # | Bước kiểm tra | Kết quả |
|---|---------------|---------|
| 1 | Chọn tháng chưa có dữ liệu tính lương | ⬜ Pass |
| 2 | Bấm nút "Tính lương" → Spinner hiển thị | ⬜ Pass |
| 3 | Bảng lương được tạo với dữ liệu đúng | ⬜ Pass |
| 4 | Trạng thái hiển thị là "Chưa tính lương" | ⬜ Pass |
| 5 | Các dòng có cột Trạng thái = "Chưa lưu" | ⬜ Pass |

**Hàm liên quan (Dành cho AI):**
- `modal_dataluong_3_tinhLuong()`, `modal_dataluong_3_xyLyData()`

---

### 2️⃣ XEM LẠI & TÍNH LẠI BẢNG LƯƠNG (Tháng đã có data)
| # | Bước kiểm tra | Kết quả |
|---|---------------|---------|
| 1 | Bấm "Tính lương" → Hiện hộp thoại hỏi (Xem lại/Tính lại) | ⬜ Pass |
| 2 | **Chọn Xem lại:** Data cũ hiện lên, Trạng thái = "Đã lưu" | ⬜ Pass |
| 3 | **Chọn Tính lại:** Data mới hiện lên, Trạng thái = "Chưa lưu" | ⬜ Pass |

**Hàm liên quan (Dành cho AI):**
- `modal_dataluong_3_taoCachedDataTinhLuong_Async()`

---

### 3️⃣ CHỈNH SỬA & TỰ ĐỘNG TÍNH TOÁN
| # | Bước kiểm tra | Kết quả |
|---|---------------|---------|
| 1 | Sửa cột "Trừ khác" → Tự động cập nhật "Tổng giảm trừ" | ⬜ Pass |
| 2 | "Tổng lương 1" và "Footer" cập nhật ngay lập tức | ⬜ Pass |
| 3 | Trạng thái dòng đổi sang "Chưa lưu" và Action = "Đang sửa" | ⬜ Pass |

**Hàm liên quan (Dành cho AI):**
- `modal_dataluong_3_updateColTruKhac()`, `updateFooterCount()`

---

### 4️⃣ LƯU DỮ LIỆU & FIX BUG CẢNH BÁO ⚠️
| # | Bước kiểm tra | Kết quả |
|---|---------------|---------|
| 1 | Bấm "Lưu" → **KHÔNG** hiện cảnh báo "Đang có dòng sửa" | ⬜ Pass |
| 2 | Lưu thành công → Thông báo "Thành công!" | ⬜ Pass |
| 3 | Trạng thái tất cả dòng reset về "Đã lưu" | ⬜ Pass |

**Note:** Đảm bảo `trangThaiAction` được reset TRƯỚC khi gọi hàm reset table.

---

### 5️⃣ XÓA DÒNG & XÓA TẤT CẢ
| # | Bước kiểm tra | Kết quả |
|---|---------------|---------|
| 1 | Xóa 1 dòng → Hỏi xác nhận → Footer cập nhật | ⬜ Pass |
| 2 | Xóa tất cả → Hỏi xác nhận → Bảng trống hoàn toàn | ⬜ Pass |

---

## 📊 TỔNG HỢP KẾT QUẢ TEST
- **Tester:** _______________
- **Ngày thực hiện:** [YYYY-MM-DD]
- **Kết luận chung:** ⬜ PASS / ⬜ FAIL

---
*Mẹo cho AI: Sử dụng workflow này khi User gõ `/test-tinh-luong` để hướng dẫn bạn qua từng bước.*
