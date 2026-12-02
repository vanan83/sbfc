/* =====================================================================
   DANH SÁCH CÔNG TRÌNH HIỂN THỊ TRÊN WEB  (sửa file này là đủ)
   ---------------------------------------------------------------------
   Mỗi công trình là một khối { ... }, cách nhau bằng dấu phẩy.
     anh       : đường dẫn ảnh, đặt ảnh vào thư mục anh/cong-trinh/
                 (nên dùng ảnh ngang tỉ lệ 4:3, rộng khoảng 1600 px)
     ten       : tên công trình
     chuDauTu  : tên chủ đầu tư
     diaDiem   : địa điểm xây dựng
     congViec  : "Thiết kế kết cấu", "Thẩm tra", ... (hiện thành nhãn nhỏ)
     quyMo     : (không bắt buộc) hiện khi khách bấm phóng to ảnh
     minhHoa   : true = ảnh minh hoạ tạm, xoá dòng này khi đã có ảnh thật
     viTri     : (không bắt buộc) phần ảnh muốn giữ khi cắt khung, vd "center 80%"
                 (0% = sát trên, 100% = sát dưới)
   Nên để 6 hoặc 9 công trình cho khung ảnh đẹp nhất.
   ===================================================================== */
window.CONG_TRINH = [
  {
    anh: "anh/cong-trinh/khach-san-marilyn.jpg",
    ten: "Khách sạn Marilyn",
    chuDauTu: "Công ty CP Du lịch Quảng Bình",
    diaDiem: "P. Đồng Phú, Đồng Hới, Quảng Bình",
    congViec: "Thiết kế bản vẽ thi công",
    quyMo: "17 tầng nổi + 01 tầng hầm, tổng diện tích sàn 11.118 m²",
    viTri: "center 82%"
  },
  {
    anh: "anh/cong-trinh/minh-hoa-1.svg",
    ten: "Trung tâm ghép tạng và cấy ghép tế bào gốc – Bệnh viện Đà Nẵng",
    chuDauTu: "BQL DA ĐTXD hạ tầng và phát triển đô thị Đà Nẵng",
    diaDiem: "P. Thạch Thang, Hải Châu, Đà Nẵng",
    congViec: "Thẩm tra",
    quyMo: "11 tầng nổi + 02 tầng hầm, tổng diện tích sàn 19.995 m²",
    minhHoa: true
  },
  {
    anh: "anh/cong-trinh/minh-hoa-4.svg",
    ten: "Khách sạn Charming Beauty",
    chuDauTu: "Công ty TNHH Charming Beauty",
    diaDiem: "P. Mỹ An, Ngũ Hành Sơn, Đà Nẵng",
    congViec: "Thiết kế bản vẽ thi công",
    quyMo: "09 tầng nổi + 01 tầng hầm, tổng diện tích sàn 2.697 m²",
    minhHoa: true
  },
  {
    anh: "anh/cong-trinh/minh-hoa-2.svg",
    ten: "Khu phức hợp Avatar Hội An",
    chuDauTu: "Công ty CP Avatar Đà Nẵng",
    diaDiem: "Bãi tắm Hà My, Điện Dương, Điện Bàn, Quảng Nam",
    congViec: "Thẩm tra",
    quyMo: "09 tầng nổi + 01 tầng hầm, tổng diện tích sàn 5.664 m²",
    minhHoa: true
  },
  {
    anh: "anh/cong-trinh/minh-hoa-5.svg",
    ten: "Nhà ở thương mại cao tầng APT-3",
    chuDauTu: "Công ty TNHH Mặt Trời Phú Quốc",
    diaDiem: "Đặc khu Phú Quốc, An Giang",
    congViec: "Thẩm tra",
    quyMo: "20 tầng + tum thang, tổng diện tích sàn 37.586,7 m²",
    minhHoa: true
  },
  {
    anh: "anh/cong-trinh/minh-hoa-3.svg",
    ten: "Trung tâm Y tế quận Liên Chiểu (giai đoạn 2)",
    chuDauTu: "BQL DA ĐTXD hạ tầng và phát triển đô thị Đà Nẵng",
    diaDiem: "525 Tôn Đức Thắng, Hòa Khánh Nam, Đà Nẵng",
    congViec: "Thẩm tra",
    quyMo: "Khối đa năng 9 tầng nổi + 01 tầng hầm, tổng diện tích sàn 16.178 m²",
    minhHoa: true
  },
  {
    anh: "anh/cong-trinh/minh-hoa-8.svg",
    ten: "Khách sạn Nam Phương",
    chuDauTu: "Công ty TNHH Mặt Trời Phú Quốc",
    diaDiem: "Đặc khu Phú Quốc, An Giang",
    congViec: "Thẩm tra",
    quyMo: "01 hầm + 14 tầng + 1 tum kỹ thuật",
    minhHoa: true
  },
  {
    anh: "anh/cong-trinh/minh-hoa-7.svg",
    ten: "Trường THPT Hòa Vang (cơ sở 2)",
    chuDauTu: "BQL DA ĐTXD hạ tầng và phát triển đô thị Đà Nẵng",
    diaDiem: "P. Khuê Trung, Cẩm Lệ, Đà Nẵng",
    congViec: "Thẩm tra",
    quyMo: "3 khối lớp học, tổng diện tích sàn 7.470 m²",
    minhHoa: true
  },
  {
    anh: "anh/cong-trinh/minh-hoa-6.svg",
    ten: "Trục tâm linh – Công viên chuyên đề (giai đoạn 2)",
    chuDauTu: "Công ty CP Mặt Trời Tây Ninh",
    diaDiem: "TP. Tây Ninh, Tây Ninh",
    congViec: "Thẩm tra",
    quyMo: "Công trình dân dụng cấp II, tổng diện tích sàn 12.713 m²",
    minhHoa: true
  }
];
