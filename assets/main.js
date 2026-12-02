(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var DS = window.CONG_TRINH || [];
  var CH = window.CAU_HINH || {};

  $("nam").textContent = new Date().getFullYear();

  /* ---- đầu trang đổi nền khi cuộn ---- */
  var dau = $("dauTrang");
  var capNhatDau = function () { dau.classList.toggle("cuon", window.scrollY > 20); };
  window.addEventListener("scroll", capNhatDau, { passive: true });
  capNhatDau();

  /* ---- menu điện thoại ---- */
  var nutMenu = $("nutMenu"), menu = $("menu");
  nutMenu.addEventListener("click", function () {
    var mo = menu.classList.toggle("mo");
    nutMenu.setAttribute("aria-expanded", mo);
  });
  menu.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { menu.classList.remove("mo"); nutMenu.setAttribute("aria-expanded", false); }
  });

  /* ---- dựng bộ ảnh công trình ---- */
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  };
  var boAnh = $("boAnh");
  boAnh.innerHTML = DS.map(function (ct, i) {
    return '<article class="o-anh hien" tabindex="0" data-i="' + i + '" aria-label="Xem lớn: ' + esc(ct.ten) + '">' +
      '<div class="o-anh__khung">' +
        '<img src="' + esc(ct.anh) + '" alt="' + esc(ct.ten) + '" loading="lazy"' + (ct.viTri ? ' style="object-position:' + esc(ct.viTri) + '"' : '') + '>' +
        (ct.congViec ? '<span class="o-anh__nhan">' + esc(ct.congViec) + '</span>' : "") +
        (ct.minhHoa ? '<span class="o-anh__mh">Ảnh minh hoạ</span>' : "") +
      '</div>' +
      '<div class="o-anh__chu">' +
        '<h3 class="o-anh__ten">' + esc(ct.ten) + '</h3>' +
        '<p class="o-anh__dong"><b>Chủ đầu tư:</b><span>' + esc(ct.chuDauTu) + '</span></p>' +
        '<p class="o-anh__dong"><b>Địa điểm:</b><span>' + esc(ct.diaDiem) + '</span></p>' +
      '</div>' +
    '</article>';
  }).join("");

  /* ---- hộp xem ảnh lớn ---- */
  var hop = $("hopXem"), hxAnh = $("hxAnh"), hxChu = $("hxChu"), dangXem = 0, oTruoc = null;
  function hienAnh(i) {
    dangXem = (i + DS.length) % DS.length;
    var ct = DS[dangXem];
    hxAnh.src = ct.anh; hxAnh.alt = ct.ten;
    hxChu.innerHTML = "<strong>" + esc(ct.ten) + "</strong>" +
      "Chủ đầu tư: " + esc(ct.chuDauTu) + "<br>Địa điểm: " + esc(ct.diaDiem) +
      (ct.congViec ? "<br>Công việc: " + esc(ct.congViec) : "") +
      (ct.quyMo ? "<br>Quy mô: " + esc(ct.quyMo) : "");
  }
  function moHop(i) {
    oTruoc = document.activeElement;
    hienAnh(i); hop.classList.add("mo"); hop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden"; $("hxDong").focus();
  }
  function dongHop() {
    hop.classList.remove("mo"); hop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = ""; if (oTruoc) oTruoc.focus();
  }
  boAnh.addEventListener("click", function (e) {
    var o = e.target.closest(".o-anh"); if (o) moHop(+o.dataset.i);
  });
  boAnh.addEventListener("keydown", function (e) {
    var o = e.target.closest(".o-anh");
    if (o && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); moHop(+o.dataset.i); }
  });
  $("hxDong").onclick = dongHop;
  $("hxTruoc").onclick = function () { hienAnh(dangXem - 1); };
  $("hxSau").onclick = function () { hienAnh(dangXem + 1); };
  hop.addEventListener("click", function (e) { if (e.target === hop) dongHop(); });
  document.addEventListener("keydown", function (e) {
    if (!hop.classList.contains("mo")) return;
    if (e.key === "Escape") dongHop();
    else if (e.key === "ArrowLeft") hienAnh(dangXem - 1);
    else if (e.key === "ArrowRight") hienAnh(dangXem + 1);
  });
  // vuốt trái/phải trên điện thoại
  var x0 = null;
  hop.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  hop.addEventListener("touchend", function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) hienAnh(dangXem + (dx < 0 ? 1 : -1));
  });

  /* ---- hiện dần khi cuộn tới ---- */
  var cacPhan = document.querySelectorAll(".hien");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (ds) {
      ds.forEach(function (d) { if (d.isIntersecting) { d.target.classList.add("da-hien"); io.unobserve(d.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    cacPhan.forEach(function (el) { io.observe(el); });
  } else {
    cacPhan.forEach(function (el) { el.classList.add("da-hien"); });
  }

  /* ---- form liên hệ ---- */
  var form = $("formLienHe"), nut = $("nutGui"), bao = $("formBao"), thanh = $("tienTrinh");
  var chuNut = nut.querySelector(".nut__chu");
  function baoTin(s, loi) { bao.textContent = s; bao.classList.toggle("loi", !!loi); }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var thieu = false;
    ["hoTen", "dienThoai", "noiDung"].forEach(function (t) {
      var o = form.elements[t], rong = !o.value.trim();
      o.classList.toggle("loi", rong); if (rong) thieu = true;
    });
    if (thieu) { baoTin("Vui lòng nhập họ tên, điện thoại và nội dung.", true); return; }

    var d = {};
    ["hoTen", "dienThoai", "email", "noiDung"].forEach(function (t) { d[t] = form.elements[t].value.trim(); });

    // Chưa cấu hình Apps Script → mở email của khách
    if (!CH.APPS_SCRIPT_URL) {
      var than = "Họ tên: " + d.hoTen + "\nĐiện thoại: " + d.dienThoai + "\nEmail: " + d.email + "\n\n" + d.noiDung;
      location.href = "mailto:" + (CH.EMAIL || "") + "?subject=" + encodeURIComponent("Yêu cầu tư vấn – " + d.hoTen) + "&body=" + encodeURIComponent(than);
      return;
    }

    // Đang gửi: vòng quay trên nút + thanh chạy + đếm giây
    var giay = 0;
    nut.disabled = true; nut.classList.add("dang-gui"); thanh.classList.add("hien-thi");
    chuNut.textContent = "Đang xử lý… 0 giây"; baoTin("");
    var dem = setInterval(function () { giay++; chuNut.textContent = "Đang xử lý… " + giay + " giây"; }, 1000);
    function xong() {
      clearInterval(dem); nut.disabled = false; nut.classList.remove("dang-gui");
      thanh.classList.remove("hien-thi"); chuNut.textContent = "Gửi yêu cầu";
    }

    fetch(CH.APPS_SCRIPT_URL, { method: "POST", mode: "no-cors", body: new URLSearchParams(d) })
      .then(function () {
        xong(); form.reset();
        baoTin("Đã gửi. SBFC sẽ liên hệ lại với anh/chị sớm nhất. Xin cảm ơn!");
      })
      .catch(function () {
        xong(); baoTin("Chưa gửi được, vui lòng gọi 0848 355 888 hoặc thử lại.", true);
      });
  });
})();
