# Website SBFC – hướng dẫn

Trang web tĩnh, chỉ 1 trang (Giới thiệu · Lĩnh vực · Công trình · Liên hệ), chạy tốt trên máy tính và điện thoại.
Mở thử: bấm đúp `index.html`.

```
website/
├─ index.html              trang chính
├─ assets/style.css        giao diện
├─ assets/main.js          xử lý (bộ ảnh, xem ảnh lớn, form)
├─ du-lieu/cong-trinh.js   ← DANH SÁCH CÔNG TRÌNH (sửa ở đây)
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

## 3. Form liên hệ lưu vào Google Sheet (Apps Script)

1. Tạo Google Sheet mới (vd "SBFC – Liên hệ web") → **Tiện ích mở rộng → Apps Script**.
2. Xoá mã mẫu, dán toàn bộ `apps-script/Code.gs`, sửa `EMAIL_NHAN` nếu cần, bấm Lưu.
3. **Triển khai → Tùy chọn triển khai mới → Ứng dụng web**:
   Thực thi với tư cách *Tôi*, Người có quyền truy cập *Bất kỳ ai* → Triển khai, cấp quyền.
4. Chép link `https://script.google.com/macros/s/.../exec`, dán vào `du-lieu/cau-hinh.js`:
   `APPS_SCRIPT_URL: "https://script.google.com/macros/s/.../exec"`
5. Đẩy lại lên GitHub. Mỗi yêu cầu khách gửi sẽ thành 1 dòng trong trang "LienHe" và có mail báo.

Khi chưa dán link, nút "Gửi yêu cầu" sẽ mở ứng dụng email của khách.

## 4. Trỏ tên miền riêng (vd sbfc.vn)

1. Tạo file `CNAME` (không đuôi) trong thư mục web, nội dung một dòng: `sbfc.vn`.
2. Tại nhà cung cấp tên miền, khai báo DNS:
   - 4 bản ghi **A** cho `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - 1 bản ghi **CNAME** cho `www` → `<tên-tài-khoản>.github.io`
3. GitHub repo → Settings → Pages → Custom domain: `sbfc.vn` → Save, đợi xong thì tick **Enforce HTTPS**.
