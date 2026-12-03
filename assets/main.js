(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var DS = window.CONG_TRINH || [];
  var CH = window.CAU_HINH || {};

  /* ---- mục Profile: chỉ hiện khi đã có link (du-lieu/cau-hinh.js) ---- */
  var mp = $("menuProfile");
  if (mp && CH.PROFILE_URL) { mp.href = CH.PROFILE_URL; mp.hidden = false; }
  var mb = $("menuBanVe");
  if (mb && CH.BAN_VE_URL) { mb.href = CH.BAN_VE_URL; mb.hidden = false; }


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
  /* ảnh Google lỗi → dùng bản dự phòng trên GitHub (anh/du-phong/<mã ảnh>.jpg) */
  function duPhong(img) {
    var m = /^https:\/\/lh3\.googleusercontent\.com\/d\/([\w-]+)=/.exec(img.src);
    if (m) img.src = "anh/du-phong/" + m[1] + (img.closest(".doi-tac") ? ".png" : ".jpg");
  }
  boAnh.addEventListener("error", function (e) { if (e.target.tagName === "IMG") duPhong(e.target); }, true);
  function veBoAnh(ds) {
    DS = ds || [];
    boAnh.innerHTML = DS.map(function (ct, i) {
      return '<article class="o-anh" tabindex="0" data-i="' + i + '" aria-label="Xem lớn: ' + esc(ct.ten) + '">' +
        '<div class="o-anh__khung">' +
          '<img src="' + esc(ct.anh) + '" alt="' + esc(ct.ten) + '" loading="lazy">' +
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
    veXemThem();
  }
  /* ---- chỉ hiện 9 công trình đầu (máy tính bảng 8, điện thoại 6) + nút Xem thêm ---- */
  var nutXT = $("nutXemThem"), moHet = false;
  function veXemThem() {
    var r = window.innerWidth, moc = r <= 720 ? 6 : r <= 960 ? 8 : 9, du = DS.length - moc;
    boAnh.classList.toggle("bo-anh--gon", !moHet);
    nutXT.hidden = du <= 0;
    nutXT.classList.toggle("mo", moHet);
    nutXT.setAttribute("aria-expanded", moHet);
    nutXT.querySelector("span").textContent = moHet ? "Thu gọn" : "Xem thêm " + du + " công trình";
  }
  nutXT.addEventListener("click", function () {
    moHet = !moHet; veXemThem();
    if (!moHet) $("cong-trinh").scrollIntoView();
  });
  window.addEventListener("resize", veXemThem);

  /* ---- khách hàng & đối tác: dưới 6 logo đứng yên, từ 6 logo chạy ngang ---- */
  var khoiDT = $("doiTac"), dayDT = $("doiTacDay"), dtCu = "", dtDs = [];
  function veDoiTac(ds) {
    var s = JSON.stringify(ds || []); if (s === dtCu) return;
    dtCu = s; dtDs = ds || []; dungDoiTac();
  }
  function dungDoiTac() {
    var chay = dtDs.length >= 6;
    khoiDT.hidden = !dtDs.length;
    khoiDT.classList.toggle("doi-tac--chay", chay);
    var o = function (phu) { return dtDs.map(function (d) {
      return '<div class="doi-tac__o"' + (phu ? ' aria-hidden="true"' : "") + '><img src="' + esc(d.anh) + '" alt="' + (phu ? "" : esc(d.ten)) + '" title="' + esc(d.ten) + '"></div>';
    }).join(""); };
    dayDT.innerHTML = o(false);
    if (!chay) return;
    /* lặp đủ dài hơn màn hình rồi nhân đôi để chạy vòng không hở */
    var rong = dayDT.scrollWidth, lan = Math.max(1, Math.ceil(window.innerWidth / Math.max(rong, 1)));
    for (var i = 1; i < lan * 2; i++) dayDT.insertAdjacentHTML("beforeend", o(true));
    /* important: vẫn chạy (chậm) cả khi máy tắt hiệu ứng chuyển động, theo yêu cầu */
    dayDT.style.setProperty("animation-duration", Math.round(rong * lan / 45) + "s", "important");
  }
  dayDT.addEventListener("error", function (e) { if (e.target.tagName === "IMG") duPhong(e.target); }, true);
  var rongCu = window.innerWidth, choDT = null;
  window.addEventListener("resize", function () {
    if (window.innerWidth === rongCu) return;
    rongCu = window.innerWidth; clearTimeout(choDT); choDT = setTimeout(dungDoiTac, 250);
  });
  var dtLuu = null;
  try { dtLuu = CH.DATA_URL && JSON.parse(localStorage.getItem("sbfc_doi_tac") || "null"); } catch (e) {}
  veDoiTac(dtLuu || window.DOI_TAC);

  /* Danh sách công trình: lấy từ Google Sheet (trang quản trị) nếu có DATA_URL,
     hiện ngay bản đã lưu lần trước rồi cập nhật; lỗi mạng thì dùng du-lieu/cong-trinh.js */
  if (CH.DATA_URL) {
    var KHOA = "sbfc_cong_trinh", daVe = false;
    try { var luu = JSON.parse(localStorage.getItem(KHOA) || "null"); if (luu && luu.length) { veBoAnh(luu); daVe = true; } } catch (e) {}
    var dem = null;
    if (!daVe) {
      var giay = 0;
      boAnh.innerHTML = '<div class="bo-anh__cho"><span class="vong-xoay"></span><span id="choChu">Đang tải công trình… 0 giây</span><i class="bo-anh__thanh"></i></div>';
      dem = setInterval(function () { giay++; var c = $("choChu"); if (c) c.textContent = "Đang tải công trình… " + giay + " giây"; }, 1000);
    }
    /* Google treo quá 15 giây cũng coi như lỗi */
    var ngat = window.AbortController ? new AbortController() : null;
    if (ngat) setTimeout(function () { ngat.abort(); }, 15000);
    fetch(CH.DATA_URL, ngat ? { signal: ngat.signal } : {}).then(function (r) { return r.json(); }).then(function (j) {
      clearInterval(dem);
      if (j && j.ok && Array.isArray(j.doiTac)) {
        try { localStorage.setItem("sbfc_doi_tac", JSON.stringify(j.doiTac)); } catch (e) {}
        veDoiTac(j.doiTac);
      }
      if (j && j.ok && j.ds && j.ds.length) {
        try { localStorage.setItem(KHOA, JSON.stringify(j.ds)); } catch (e) {}
        veBoAnh(j.ds);
      } else if (!daVe) veBoAnh(window.CONG_TRINH);
    }).catch(function () { clearInterval(dem); if (!daVe) veBoAnh(window.CONG_TRINH); });
  } else {
    veBoAnh(DS);
  }

  /* ---- hộp xem ảnh lớn ---- */
  var hop = $("hopXem"), hxAnh = $("hxAnh"), hxChu = $("hxChu"), dangXem = 0, oTruoc = null;
  hxAnh.addEventListener("error", function () { duPhong(hxAnh); });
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

})();
