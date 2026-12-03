/* Đếm lượt xem + lượt bấm, gửi về trang quản trị SBFC. Không cookie, không lưu IP hay thông tin cá nhân.
   Máy không muốn bị đếm: mở https://sbfc.vn/?khongdem=1 một lần (bật lại: ?khongdem=0). */
(function () {
  "use strict";
  var url = (window.CAU_HINH || {}).DATA_URL, m = /[?&]khongdem=([01])/.exec(location.search);
  function kho(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }
  if (m) kho("sbfc_khong_dem", m[1]);
  if (!url || !/^(www\.)?sbfc\.vn$/.test(location.hostname) || navigator.webdriver || kho("sbfc_khong_dem") === "1") return;
  function gui(o) {
    var s = JSON.stringify(o);
    try { if (navigator.sendBeacon && navigator.sendBeacon(url, s)) return; } catch (e) {}
    try { fetch(url, { method: "POST", mode: "no-cors", keepalive: true, body: s }); } catch (e) {}
  }
  function nguon() {
    var h = ""; try { h = new URL(document.referrer).hostname; } catch (e) {}
    if (!h) return "trucTiep";
    if (/(^|\.)sbfc\.vn$/.test(h)) return "";
    return /(^|\.)google\./.test(h) ? "google" : /facebook|fb\.|messenger/.test(h) ? "facebook" : /zalo/.test(h) ? "zaloDen" : "khac";
  }
  function dem() {
    var nay = new Date().toLocaleDateString("sv-SE"), moi = kho("sbfc_ngay") !== nay;
    if (moi) kho("sbfc_ngay", nay);
    gui({ l: "xem", t: /\/kien-thuc\//.test(location.pathname) ? "baiViet" : "trangChu", n: nguon(), k: moi ? 1 : 0 });
  }
  window.addEventListener("load", function () { setTimeout(dem, 2000); });
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]"); if (!a) return;
    var h = a.href, l = /^tel:/.test(h) ? "goi" : /zalo\.me/.test(h) ? "zalo" : /^mailto:/.test(h) ? "email" :
      /g\.page\/r\/|maps\.app\.goo\.gl/.test(h) ? "danhGia" : a.id === "menuProfile" ? "profile" : a.id === "menuBanVe" ? "banVe" : "";
    if (l) gui({ l: l });
  });
})();
