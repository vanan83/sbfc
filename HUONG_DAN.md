# Website SBFC – hướng dẫn

Trang web tĩnh, chỉ 1 trang (Giới thiệu · Lĩnh vực · Công trình · Liên hệ), chạy tốt trên máy tính và điện thoại.
Mở thử: bấm đúp `index.html`.

```
website/
├─ index.html              trang chính
├─ assets/style.css        giao diện
├─ assets/main.js          xử lý (bộ ảnh, xem ảnh lớn, form)
├─ du-lieu/cong-trinh.js   ← danh sách DỰ PHÒNG (tự sinh, không sửa tay)
├─ du-lieu/cau-hinh.js     ← link Apps Script, email
├─ anh/cong-trinh/         ← ảnh công trình
├─ apps-script/Code.gs     mã dán vào Google Apps Script
└─ toi_uu_anh.py           thu nhỏ ảnh trước khi đưa lên
```

## 1. Thay ảnh công trình thật

1. Chép ảnh vào `anh/cong-trinh/`, đặt tên không dấu, không khoảng trắng (vd `bv-da-nang.jpg`).
   Ảnh ngang tỉ lệ 4:3 là đẹp nhất.
2. Chạy `python toi_uu_anh.py` để thu nhỏ ảnh (web tải nhanh hơn trên điện thoại).
3. Mở `du-lieu/cong-trinh.js`, sửa khối của công trình tương ứng:

```js
{
  anh: "anh/cong-trinh/bv-da-nang.jpg",
  ten: "Trung tâm ghép tạng – Bệnh viện Đà Nẵng",
  chuDauTu: "BQL DA ĐTXD hạ tầng và phát triển đô thị Đà Nẵng",
  diaDiem: "Hải Châu, Đà Nẵng",
  congViec: "Thẩm tra",
  quyMo: "11 tầng nổi + 02 tầng hầm"
},
```

   Xoá dòng `minhHoa: true` khi đã dùng ảnh thật (nhãn "Ảnh minh hoạ" sẽ mất).
4. Để 6 hoặc 9 công trình là khung ghép đẹp nhất (3 cột trên máy tính, 2 cột máy tính bảng, 1 cột điện thoại).

## 2. Đưa lên GitHub Pages (miễn phí)

1. Tạo repo mới trên GitHub, ví dụ `sbfc`, đẩy toàn bộ nội dung thư mục `website/` lên nhánh `main`.
2. Repo → **Settings → Pages** → Source: *Deploy from a branch*, Branch `main` / `(root)` → Save.
3. Vài phút sau web chạy ở `https://<tên-tài-khoản>.github.io/sbfc/`.

## 3. Trang quản trị công trình (Google Apps Script)

Tự thêm / sửa / xoá / đổi thứ tự công trình và tải ảnh lên, không cần sửa code.
Dữ liệu nằm ở Google Sheet "SBFC – Danh sách công trình", ảnh ở thư mục Drive "SBFC – Ảnh công trình".

**Cài đặt (làm 1 lần):**
1. Vào https://script.google.com → **Dự án mới**, đặt tên "SBFC Quản trị".
2. Xoá nội dung có sẵn trong `Code.gs`, dán toàn bộ file `apps-script/Code.gs` vào.
   Sửa dòng `const MAT_KHAU_MOI = "sbfc@2026";` thành mật khẩu riêng.
3. Bấm dấu **+** cạnh "Tệp" → **HTML**, đặt tên đúng `QuanTri`, dán toàn bộ file `apps-script/QuanTri.html`.
4. Chọn hàm **caiDat** trên thanh công cụ → **Chạy** → cấp quyền (Drive, Sheets).
   Chạy xong sẽ có Sheet + thư mục ảnh + 9 công trình mẫu.
5. **Triển khai → Tác vụ triển khai mới → Ứng dụng web**:
   - Thực thi với tư cách: **Tôi**
   - Người có quyền truy cập: **Bất kỳ ai**
   → Triển khai → sao chép **URL ứng dụng web** (đuôi `/exec`).
6. Gửi link đó để dán vào `du-lieu/cau-hinh.js` (dòng `DATA_URL`).

**Dùng hằng ngày:** mở `<link /exec>?trang=quantri` (nên lưu dấu trang, dùng được trên điện thoại),
nhập mật khẩu → Thêm / Sửa / Xoá / ↑↓ đổi thứ tự / bỏ dấu "Hiện trên web" để ẩn tạm.
Ảnh dọc hay ngang đều được, trang tự thu nhỏ trước khi tải lên.

**Đổi mật khẩu:** sửa `MAT_KHAU_MOI` trong Code.gs → chạy hàm `doiMatKhau`.
**Sửa code Apps Script sau này:** Triển khai → Quản lý triển khai → ✏️ → Phiên bản: *Phiên bản mới* → Triển khai (giữ nguyên link).

## 4. Trỏ tên miền riêng (vd sbfc.vn)

1. Tạo file `CNAME` (không đuôi) trong thư mục web, nội dung một dòng: `sbfc.vn`.
2. Tại nhà cung cấp tên miền, khai báo DNS:
   - 4 bản ghi **A** cho `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - 1 bản ghi **CNAME** cho `www` → `<tên-tài-khoản>.github.io`
3. GitHub repo → Settings → Pages → Custom domain: `sbfc.vn` → Save, đợi xong thì tick **Enforce HTTPS**.

## Sao lưu công trình lên GitHub

Thêm/sửa công trình ở trang quản trị xong, bấm đúp `cong-cu/CAP_NHAT_DU_PHONG.bat`: tải danh sách + ảnh từ Google về `du-lieu/cong-trinh.js`, `anh/du-phong/` rồi đẩy lên GitHub. Web tự dùng bản này khi Google lỗi.
