"""Sinh trang Kiến thức từ cong-cu/bai-viet/*.txt → kien-thuc/ và sitemap.xml.
Chạy: python -X utf8 cong-cu/tao_bai_viet.py   (tệp có dòng "nhap: co" thì bỏ qua)"""
import html, json, re, sys
from pathlib import Path
GOC = Path(__file__).resolve().parent.parent
W = "https://sbfc.vn/"
PB = re.search(r"style\.css\?v=(\w+)", (GOC/"index.html").read_text("utf-8")).group(1)
e = lambda s: html.escape(s, quote=True)
vn = lambda d: "/".join(reversed(d.split("-")))

def doc(p):
    dau, than = p.read_text("utf-8-sig").replace("\r\n", "\n").split("\n\n", 1)
    b = dict(x.split(": ", 1) for x in dau.split("\n"))
    assert {"tieu-de", "mo-ta", "ngay"} <= b.keys(), p
    assert re.fullmatch(r"[a-z0-9-]+", p.stem), p
    b["ma"] = p.stem; b["than"] = than.strip()
    b["phut"] = max(1, round(len(than.split()) / 200))
    return b

def thanh_html(s):
    kq = []
    for k in re.split(r"\n\s*\n", re.sub(r"(?m)^(## .+)$", r"\n\1\n", s)):
        k = k.strip()
        if not k: continue
        if k.startswith("## "): kq.append(f"<h2>{e(k[3:])}</h2>")
        elif k.startswith("- "): kq.append("<ul>" + "".join(f"<li>{e(x[2:].strip())}</li>" for x in k.split("\n")) + "</ul>")
        else: kq.append(f"<p>{e(k)}</p>")
    return "\n".join(kq)

def trang(tieu, mota, duong, lui, than, ld=None, loai="website"):
    nha = lui + "index.html"
    ld = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace("<", "\\u003c") + '</script>\n' if ld else ''
    return f'''<!doctype html>
<html lang="vi" translate="no">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="google" content="notranslate">
<title>{e(tieu)} | SBFC</title>
<meta name="description" content="{e(mota)}">
<link rel="canonical" href="{W}{duong}">
<meta property="og:type" content="{loai}">
<meta property="og:locale" content="vi_VN">
<meta property="og:site_name" content="SBFC">
<meta property="og:url" content="{W}{duong}">
<meta property="og:title" content="{e(tieu)}">
<meta property="og:description" content="{e(mota)}">
<meta property="og:image" content="{W}anh/chia-se.jpg">
<meta name="theme-color" content="#0b1814">
<link rel="icon" href="{lui}anh/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{lui}assets/style.css?v={PB}">
{ld}</head>
<body>
<header class="dau-trang cuon">
  <div class="khung dau-trang__trong">
    <a href="{nha}" class="logo" aria-label="SBFC – trang chủ"><img src="{lui}anh/logo-trang.png" alt="SBFC Consultant-Expert" width="150" height="47"></a>
    <nav class="menu" id="menu">
      <a href="{nha}#gioi-thieu">Giới thiệu</a>
      <a href="{nha}#linh-vuc">Lĩnh vực</a>
      <a href="{nha}#cong-trinh">Công trình</a>
      <a href="{nha}#quy-trinh">Quy trình</a>
      <a href="{lui}kien-thuc/index.html">Kiến thức</a>
      <a href="{nha}#lien-he" class="menu__nut">Liên hệ <i class="mui-ten"></i></a>
    </nav>
    <button class="nut-menu" id="nutMenu" aria-label="Mở menu" aria-expanded="false"><span></span><span></span></button>
  </div>
</header>
<main class="kt">
{than}
</main>
<footer class="lien-he">
  <div class="khung kt-cuoi">
    <p><b>Cần trao đổi về công trình của bạn?</b><br>SBFC – thiết kế kết cấu, thẩm tra, quản lý chất lượng.</p>
    <div class="lh-nut">
      <a class="nut nut--toi" href="tel:0848355888">Gọi tư vấn <i class="mui-ten"></i></a>
      <a class="nut nut--toi" href="https://zalo.me/0848355888" target="_blank" rel="noopener">Nhắn Zalo <i class="mui-ten"></i></a>
    </div>
  </div>
  <div class="lh-cuoi">© 2026 SBFC Consulting and Quality Management JSC. All rights reserved.</div>
</footer>
<script>
(function(){{var n=document.getElementById("nutMenu"),m=document.getElementById("menu");n.onclick=function(){{n.setAttribute("aria-expanded",m.classList.toggle("mo"))}};}})();
</script>
<script src="{lui}du-lieu/cau-hinh.js?v={PB}"></script>
<script src="{lui}assets/thong-ke.js?v={PB}"></script>
</body>
</html>
'''

def the(b, lui):
    return (f'<a class="kt-the" href="{lui}{b["ma"]}/index.html"><small>{vn(b["ngay"])} · {b["phut"]} phút đọc</small>'
            f'<h3>{e(b["tieu-de"])}</h3><p>{e(b["mo-ta"])}</p><span>Đọc bài →</span></a>')

def main():
    bai = [doc(p) for p in sorted((GOC/"cong-cu/bai-viet").glob("*.txt"))]
    bai = sorted([b for b in bai if b.get("nhap") != "co"], key=lambda b: (b["ngay"], b["tieu-de"]), reverse=True)
    if not bai: sys.exit("Chưa có bài nào.")
    KT = GOC/"kien-thuc"; KT.mkdir(exist_ok=True)
    KT.joinpath("index.html").write_text(trang("Kiến thức kết cấu & xây dựng",
        "Bài viết ngắn của SBFC về thiết kế kết cấu, thẩm tra và chất lượng công trình dành cho chủ đầu tư.", "kien-thuc/", "../",
        '<div class="khung"><p class="nhan">Kiến thức</p><h1>Kết cấu &amp; xây dựng, nói dễ hiểu</h1>'
        '<p class="kt-mo">Bài viết ngắn dành cho chủ đầu tư và đơn vị thiết kế, thi công.</p><div class="kt-luoi">'
        + "".join(the(b, "") for b in bai) + "</div></div>"), "utf-8", newline="\n")
    for b in bai:
        d = f'kien-thuc/{b["ma"]}/'
        ld = {"@context": "https://schema.org", "@type": "Article", "headline": b["tieu-de"], "description": b["mo-ta"], "datePublished": b["ngay"],
              "image": W + "anh/chia-se.jpg", "mainEntityOfPage": W + d, "author": {"@type": "Organization", "name": "SBFC", "url": W},
              "publisher": {"@type": "Organization", "name": "SBFC", "url": W}}
        khac = [x for x in bai if x is not b][:2]
        than = (f'<article class="khung kt-bai"><p class="kt-lui"><a href="../index.html">← Kiến thức</a></p><h1>{e(b["tieu-de"])}</h1>'
                f'<p class="kt-tt">SBFC · {vn(b["ngay"])} · {b["phut"]} phút đọc</p>{thanh_html(b["than"])}'
                '<p class="kt-luu">Nội dung mang tính tham khảo chung. Mỗi công trình cần được kỹ sư xem xét theo điều kiện cụ thể.</p></article>'
                + (f'<div class="khung kt-khac"><h2>Bài khác</h2><div class="kt-luoi">{"".join(the(x, "../") for x in khac)}</div></div>' if khac else ""))
        (GOC/d).mkdir(exist_ok=True)
        (GOC/d/"index.html").write_text(trang(b["tieu-de"], b["mo-ta"], d, "../../", than, ld, "article"), "utf-8", newline="\n")
    cu = re.findall(r"<url>.*?</url>", (GOC/"sitemap.xml").read_text("utf-8"), re.S)
    giu = [u for u in cu if "/kien-thuc/" not in u]
    giu.append(f"<url><loc>{W}kien-thuc/</loc><lastmod>{bai[0]['ngay']}</lastmod></url>")
    giu += [f"<url><loc>{W}kien-thuc/{b['ma']}/</loc><lastmod>{b['ngay']}</lastmod></url>" for b in bai]
    (GOC/"sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "\n".join(giu) + "\n</urlset>\n", "utf-8", newline="\n")
    print("Đã sinh", len(bai), "bài.")
main()
