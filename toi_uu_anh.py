"""Thu nhỏ ảnh công trình cho web nhẹ, tải nhanh trên điện thoại.

Cách dùng: chép ảnh gốc vào anh/cong-trinh/ rồi chạy
    python toi_uu_anh.py
Ảnh .jpg/.jpeg/.png rộng hơn 1600 px sẽ được thu về 1600 px, lưu JPG chất lượng 82.
Ảnh gốc được giữ lại trong anh/_goc/ (thư mục này không cần đưa lên GitHub).
"""
from pathlib import Path
import shutil
from PIL import Image, ImageOps

GOC = Path(__file__).parent / "anh"
THU_MUC = GOC / "cong-trinh"
LUU_GOC = GOC / "_goc"
RONG_TOI_DA = 1600

for f in sorted(THU_MUC.iterdir()):
    if f.suffix.lower() not in (".jpg", ".jpeg", ".png"):
        continue
    im = Image.open(f)
    im = ImageOps.exif_transpose(im)
    if im.width <= RONG_TOI_DA and f.stat().st_size < 450_000 and f.suffix.lower() != ".png":
        print("giữ nguyên ", f.name)
        continue
    LUU_GOC.mkdir(exist_ok=True)
    shutil.copy2(f, LUU_GOC / f.name)
    if im.width > RONG_TOI_DA:
        im = im.resize((RONG_TOI_DA, round(im.height * RONG_TOI_DA / im.width)), Image.LANCZOS)
    dich = f.with_suffix(".jpg")
    im.convert("RGB").save(dich, quality=82, optimize=True, progressive=True)
    if dich != f:
        f.unlink()
    print(f"đã tối ưu  {dich.name}  {im.width}x{im.height}  {dich.stat().st_size // 1024} KB")

print("Xong. Nhớ sửa tên ảnh trong du-lieu/cong-trinh.js nếu đuôi file đổi sang .jpg")
