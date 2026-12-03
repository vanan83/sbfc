"""Sao lưu danh sách + ảnh công trình từ trang quản trị Google vào web (GitHub).
Chạy: bấm đúp CAP_NHAT_DU_PHONG.bat (tự đẩy lên GitHub), hoặc python cap_nhat_du_phong.py --khong-day
Lỗi ở bất kỳ ảnh nào thì dừng, giữ nguyên bản dự phòng cũ."""
import io, json, re, subprocess, sys, time, urllib.request
from pathlib import Path
from PIL import Image

sys.stdout.reconfigure(encoding="utf-8")
GOC = Path(__file__).resolve().parent.parent
ANH = GOC / "anh" / "du-phong"
DL = GOC / "du-lieu" / "cong-trinh.js"
GIT = ["git", "--git-dir=D:/1. PYTHON/MyApp/_git/sbfc.git", f"--work-tree={GOC}"]
RE_ID = re.compile(r"^https://lh3\.googleusercontent\.com/d/([\w-]+)=")
RE_WEB = re.compile(r"^https://(?:vanan83\.github\.io/sbfc|sbfc\.vn)/(anh/(?:cong-trinh|doi-tac)/[\w.-]+)$")

def tai(url):
    for lan in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=60) as r:
                return r.read()
        except Exception:
            if lan == 2: raise
            time.sleep(3)

def main():
    url = re.search(r'DATA_URL:\s*"([^"]+)"', (GOC / "du-lieu/cau-hinh.js").read_text("utf-8")).group(1)
    print("Đang tải danh sách…")
    j = json.loads(tai(url))
    ds = j.get("ds") or []
    if not j.get("ok") or not ds: sys.exit("Danh sách trống hoặc lỗi – giữ nguyên bản dự phòng cũ.")
    moi, kq = {}, []
    for i, ct in enumerate(ds, 1):
        print(f"[{i}/{len(ds)}] {ct['ten']}")
        m, w = RE_ID.match(ct["anh"]), RE_WEB.match(ct["anh"])
        if m:
            ten = m.group(1) + ".jpg"
            # ảnh Drive không đổi theo mã nên đã có thì dùng lại
            if not (ANH / ten).exists():
                im = Image.open(io.BytesIO(tai(ct["anh"])))
                b = io.BytesIO(); im.convert("RGB").save(b, "JPEG", quality=85, optimize=True, progressive=True)
                moi[ten] = b.getvalue()
            duong = "anh/du-phong/" + ten
        elif w and (GOC / w.group(1)).exists():
            duong = w.group(1)
        else:
            sys.exit(f"Không nhận ra ảnh: {ct['anh']}")
        kq.append({**ct, "anh": duong})
    dt = j.get("doiTac")          # None = Apps Script chưa có phần đối tác
    kq_dt = []
    for d in dt or []:
        print("Đối tác:", d["ten"])
        m, w = RE_ID.match(d["anh"]), RE_WEB.match(d["anh"])
        if m:
            ten = m.group(1) + ".png"
            if not (ANH / ten).exists():
                im = Image.open(io.BytesIO(tai(d["anh"])))
                b = io.BytesIO(); im.convert("RGBA").save(b, "PNG", optimize=True); moi[ten] = b.getvalue()
            duong = "anh/du-phong/" + ten
        elif w and (GOC / w.group(1)).exists(): duong = w.group(1)
        else: sys.exit(f"Không nhận ra logo: {d['anh']}")
        kq_dt.append({"anh": duong, "ten": d["ten"]})
    ANH.mkdir(parents=True, exist_ok=True)
    for ten, b in moi.items(): (ANH / ten).write_bytes(b)
    dung = {k["anh"] for k in kq}
    for f in ANH.glob("*.jpg"):
        if "anh/du-phong/" + f.name not in dung: f.unlink()
    if dt is not None:
        dung_dt = {k["anh"] for k in kq_dt}
        for f in ANH.glob("*.png"):
            if "anh/du-phong/" + f.name not in dung_dt: f.unlink()
        (GOC / "du-lieu/doi-tac.js").write_text("/* ĐỐI TÁC DỰ PHÒNG – tự sinh, KHÔNG sửa tay (sửa ở trang quản trị). */\n"
            "window.DOI_TAC = " + json.dumps(kq_dt, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
    DL.write_text("/* DANH SÁCH DỰ PHÒNG – tự sinh bởi cong-cu/cap_nhat_du_phong.py, KHÔNG sửa tay.\n"
                  "   Web chỉ dùng khi không đọc được trang quản trị Google. */\n"
                  "window.CONG_TRINH = " + json.dumps(kq, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
    # đổi ?v= của cong-trinh.js để trình duyệt lấy bản mới
    ix = GOC / "index.html"
    s, n = re.subn(r"(cong-trinh|doi-tac)\.js\?v=\w+", r"\1.js?v=" + time.strftime("%Y%m%d%H%M"), ix.read_text("utf-8"))
    assert n == 2
    def git(*a, **k): return subprocess.run(GIT + list(a), cwd=GOC, **k)
    print(f"Đã sao lưu {len(kq)} công trình, {len(kq_dt)} đối tác, {len(moi)} ảnh mới.")
    tep = ["du-lieu/cong-trinh.js", "du-lieu/doi-tac.js", "anh/du-phong"]
    if not git("status", "--porcelain", "--", *tep, capture_output=True).stdout.strip():
        return print("Không có gì thay đổi.")
    ix.write_text(s, encoding="utf-8")
    if "--khong-day" in sys.argv: return
    tep.append("index.html")
    git("add", "--", *tep, check=True)
    git("commit", "-q", "-m", "Cập nhật danh sách công trình dự phòng", "--", *tep, check=True)
    git("push", "-q", "origin", "main", check=True)
    print("Đã đẩy lên GitHub.")

main()
