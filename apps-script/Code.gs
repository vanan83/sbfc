/* =====================================================================
   SBFC – QUẢN TRỊ DANH SÁCH CÔNG TRÌNH (Google Apps Script)
   ---------------------------------------------------------------------
   - Trang quản trị:  <link /exec>?trang=quantri   (đăng nhập bằng mật khẩu)
   - Web SBFC đọc:    <link /exec>                 (trả JSON các công trình đang hiện)
   Dữ liệu lưu ở Google Sheet "SBFC – Danh sách công trình",
   ảnh lưu ở thư mục Drive "SBFC – Ảnh công trình" (chia sẻ xem bằng link).
   Cài đặt: xem HUONG_DAN.md (mục "Trang quản trị công trình").
   ===================================================================== */

// Đổi mật khẩu này TRƯỚC khi chạy caiDat() lần đầu.
// Sau này đổi mật khẩu: sửa dòng dưới rồi chạy hàm doiMatKhau().
const MAT_KHAU_MOI = "sbfc@2026";

const TEN_SHEET = "CongTrinh";
const COT = ["id", "thuTu", "hien", "ten", "chuDauTu", "diaDiem", "congViec", "quyMo", "anhId", "anhUrl", "ghim"];
const WEB = "https://sbfc.vn/";

/* ---------- Chạy 1 lần: tạo Sheet + thư mục ảnh + dữ liệu mẫu ---------- */
function caiDat() {
  const p = PropertiesService.getScriptProperties();
  let ss = null;
  try { ss = SpreadsheetApp.getActiveSpreadsheet(); } catch (e) {}   // script mở từ Sheet (Tiện ích mở rộng → Apps Script)
  if (ss) p.setProperty("SHEET_ID", ss.getId());
  else if (p.getProperty("SHEET_ID")) ss = SpreadsheetApp.openById(p.getProperty("SHEET_ID"));
  else { ss = SpreadsheetApp.create("SBFC – Danh sách công trình"); p.setProperty("SHEET_ID", ss.getId()); }

  let sh = ss.getSheetByName(TEN_SHEET);
  if (!sh) {
    sh = ss.getSheets()[0];
    sh.setName(TEN_SHEET);
  }
  if (sh.getLastRow() === 0) {
    sh.appendRow(COT);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, COT.length).setFontWeight("bold");
  }

  if (!p.getProperty("FOLDER_ID")) {
    // thư mục ảnh đặt cạnh file Sheet (nếu được), không thì ở gốc Drive
    let cha = null;
    try { const ds = DriveApp.getFileById(ss.getId()).getParents(); if (ds.hasNext()) cha = ds.next(); } catch (e) {}
    const f = cha ? cha.createFolder("_anh-cong-trinh") : DriveApp.createFolder("SBFC – Ảnh công trình");
    f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    p.setProperty("FOLDER_ID", f.getId());
  }
  if (!p.getProperty("MAT_KHAU")) p.setProperty("MAT_KHAU", MAT_KHAU_MOI);

  if (sh.getLastRow() === 1) {
    MAU.forEach(function (m, i) {
      sh.appendRow([Utilities.getUuid(), i + 1, true, m[0], m[1], m[2], m[3], m[4], "", WEB + "anh/cong-trinh/" + m[5]]);
    });
  }
  Logger.log("Sheet: " + ss.getUrl());
  Logger.log("Thư mục ảnh: " + DriveApp.getFolderById(p.getProperty("FOLDER_ID")).getUrl());
}

function doiMatKhau() {
  PropertiesService.getScriptProperties().setProperty("MAT_KHAU", MAT_KHAU_MOI);
  Logger.log("Đã đổi mật khẩu.");
}

const MAU = [
  ["Khách sạn Marilyn", "Công ty CP Du lịch Quảng Bình", "P. Đồng Phú, Đồng Hới, Quảng Bình", "Thiết kế bản vẽ thi công", "17 tầng nổi + 01 tầng hầm, tổng diện tích sàn 11.118 m²", "khach-san-marilyn.jpg"],
  ["Trung tâm ghép tạng và cấy ghép tế bào gốc – Bệnh viện Đà Nẵng", "BQL DA ĐTXD hạ tầng và phát triển đô thị Đà Nẵng", "P. Thạch Thang, Hải Châu, Đà Nẵng", "Thẩm tra", "11 tầng nổi + 02 tầng hầm, tổng diện tích sàn 19.995 m²", "mau-1.jpg"],
  ["Khách sạn Charming Beauty", "Công ty TNHH Charming Beauty", "P. Mỹ An, Ngũ Hành Sơn, Đà Nẵng", "Thiết kế bản vẽ thi công", "09 tầng nổi + 01 tầng hầm, tổng diện tích sàn 2.697 m²", "mau-2.jpg"],
  ["Khu phức hợp Avatar Hội An", "Công ty CP Avatar Đà Nẵng", "Bãi tắm Hà My, Điện Dương, Điện Bàn, Quảng Nam", "Thẩm tra", "09 tầng nổi + 01 tầng hầm, tổng diện tích sàn 5.664 m²", "mau-3.jpg"],
  ["Nhà ở thương mại cao tầng APT-3", "Công ty TNHH Mặt Trời Phú Quốc", "Đặc khu Phú Quốc, An Giang", "Thẩm tra", "20 tầng + tum thang, tổng diện tích sàn 37.586,7 m²", "mau-4.jpg"],
  ["Trung tâm Y tế quận Liên Chiểu (giai đoạn 2)", "BQL DA ĐTXD hạ tầng và phát triển đô thị Đà Nẵng", "525 Tôn Đức Thắng, Hòa Khánh Nam, Đà Nẵng", "Thẩm tra", "Khối đa năng 9 tầng nổi + 01 tầng hầm, tổng diện tích sàn 16.178 m²", "minh-hoa-3.svg"],
  ["Khách sạn Nam Phương", "Công ty TNHH Mặt Trời Phú Quốc", "Đặc khu Phú Quốc, An Giang", "Thẩm tra", "01 hầm + 14 tầng + 1 tum kỹ thuật", "minh-hoa-8.svg"],
  ["Trường THPT Hòa Vang (cơ sở 2)", "BQL DA ĐTXD hạ tầng và phát triển đô thị Đà Nẵng", "P. Khuê Trung, Cẩm Lệ, Đà Nẵng", "Thẩm tra", "3 khối lớp học, tổng diện tích sàn 7.470 m²", "minh-hoa-7.svg"],
  ["Trục tâm linh – Công viên chuyên đề (giai đoạn 2)", "Công ty CP Mặt Trời Tây Ninh", "TP. Tây Ninh, Tây Ninh", "Thẩm tra", "Công trình dân dụng cấp II, tổng diện tích sàn 12.713 m²", "minh-hoa-6.svg"]
];

/* ---------- Cổng web ---------- */
function doGet(e) {
  const trang = e && e.parameter && e.parameter.trang;
  if (trang === "quantri") {
    return HtmlService.createHtmlOutputFromFile("QuanTri")
      .setTitle("SBFC – Quản trị công trình")
      .addMetaTag("viewport", "width=device-width, initial-scale=1");
  }
  const ds = docDs_().filter(function (r) { return r.hien; }).map(choWeb_);
  return ContentService.createTextOutput(JSON.stringify({ ok: true, ds: ds, doiTac: dtChoWeb_(), nhanXet: nxChoWeb_() }))
    .setMimeType(ContentService.MimeType.JSON);
}

function choWeb_(r) {
  return { anh: linkAnh_(r, 1600), ten: r.ten, chuDauTu: r.chuDauTu, diaDiem: r.diaDiem, congViec: r.congViec, quyMo: r.quyMo };
}
function linkAnh_(r, rong) {
  return r.anhId ? "https://lh3.googleusercontent.com/d/" + r.anhId + "=w" + rong : (r.anhUrl || "");
}

/* ---------- Đọc / ghi Sheet ---------- */
function sheet_() {
  const id = PropertiesService.getScriptProperties().getProperty("SHEET_ID");
  if (!id) throw new Error("Chưa chạy caiDat().");
  return SpreadsheetApp.openById(id).getSheetByName(TEN_SHEET);
}
function docDs_() {
  const v = sheet_().getDataRange().getValues();
  const dau = v.shift() || [];
  return v.filter(function (h) { return h[0]; }).map(function (h) {
    const r = {};
    dau.forEach(function (c, i) { r[c] = h[i]; });
    r.hien = r.hien === true || String(r.hien).toUpperCase() === "TRUE";
    r.thuTu = Number(r.thuTu) || 0;
    r.ghim = r.ghim === true || String(r.ghim).toUpperCase() === "TRUE";
    return r;
  }).sort(function (a, b) { return (b.ghim - a.ghim) || (a.thuTu - b.thuTu); });
}
function ghiDs_(ds) {
  const sh = sheet_();
  sh.getRange(1, 1, 1, COT.length).setValues([COT]).setFontWeight("bold");   // thêm cột mới (vd "ghim") nếu Sheet cũ chưa có
  // công trình ghim luôn đứng đầu, giữ nguyên thứ tự trong từng nhóm
  ds = ds.filter(function (r) { return r.ghim; }).concat(ds.filter(function (r) { return !r.ghim; }));
  if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, COT.length).clearContent();
  if (!ds.length) return;
  const rows = ds.map(function (r, i) {
    r.thuTu = i + 1;
    return COT.map(function (c) { return r[c] === undefined ? "" : r[c]; });
  });
  sh.getRange(2, 1, rows.length, COT.length).setValues(rows);
}

/* ---------- Kiểm tra mật khẩu (khoá 15 phút sau 6 lần sai) ---------- */
function kiemTra_(mk) {
  const c = CacheService.getScriptCache();
  const sai = Number(c.get("sai") || 0);
  if (sai >= 6) throw new Error("Nhập sai quá nhiều lần, vui lòng thử lại sau 15 phút.");
  if (String(mk || "") !== PropertiesService.getScriptProperties().getProperty("MAT_KHAU")) {
    c.put("sai", String(sai + 1), 900);
    throw new Error("Sai mật khẩu.");
  }
}
function choQuanTri_() {
  return docDs_().map(function (r) {
    return { id: r.id, hien: r.hien, ten: r.ten, chuDauTu: r.chuDauTu, diaDiem: r.diaDiem,
             congViec: r.congViec, quyMo: r.quyMo, ghim: r.ghim, anhNho: linkAnh_(r, 400) };
  });
}

/* ---------- Hàm gọi từ trang quản trị ---------- */
function qtDangNhap(mk) { kiemTra_(mk); return choQuanTri_(); }

// ct: {id?, ten, chuDauTu, diaDiem, congViec, quyMo, hien}; anh: {data(base64), mime, ten} hoặc null
function qtLuu(mk, ct, anh) {
  kiemTra_(mk);
  if (!ct || !String(ct.ten || "").trim()) throw new Error("Chưa nhập tên công trình.");
  const khoa = LockService.getScriptLock(); khoa.waitLock(20000);
  try {
    const ds = docDs_();
    let r = ct.id ? ds.filter(function (x) { return x.id === ct.id; })[0] : null;
    if (ct.id && !r) throw new Error("Không tìm thấy công trình (có thể đã bị xoá).");
    if (!r) {   // công trình mới: nằm ngay sau các công trình đã ghim
      r = { id: Utilities.getUuid(), anhId: "", anhUrl: "", ghim: false };
      ds.splice(ds.filter(function (x) { return x.ghim; }).length, 0, r);
    }
    ["ten", "chuDauTu", "diaDiem", "congViec", "quyMo"].forEach(function (k) { r[k] = String(ct[k] || "").trim().slice(0, 300); });
    r.hien = ct.hien !== false;
    if (anh && anh.data) {
      if (!/^image\/(jpeg|png|webp)$/.test(anh.mime || "")) throw new Error("Ảnh phải là JPG, PNG hoặc WEBP.");
      const bytes = Utilities.base64Decode(anh.data);
      if (bytes.length > 8 * 1024 * 1024) throw new Error("Ảnh quá lớn (tối đa 8MB).");
      const thuMuc = DriveApp.getFolderById(PropertiesService.getScriptProperties().getProperty("FOLDER_ID"));
      const tep = thuMuc.createFile(Utilities.newBlob(bytes, anh.mime, (r.ten || "cong-trinh").slice(0, 60) + ".jpg"));
      tep.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      if (r.anhId) { try { DriveApp.getFileById(r.anhId).setTrashed(true); } catch (e) {} }
      r.anhId = tep.getId(); r.anhUrl = "";
    }
    if (!r.anhId && !r.anhUrl) throw new Error("Công trình mới cần có ảnh.");
    ghiDs_(ds);
  } finally { khoa.releaseLock(); }
  return choQuanTri_();
}

function qtXoa(mk, id) {
  kiemTra_(mk);
  const khoa = LockService.getScriptLock(); khoa.waitLock(20000);
  try {
    const ds = docDs_();
    const r = ds.filter(function (x) { return x.id === id; })[0];
    if (r && r.anhId) { try { DriveApp.getFileById(r.anhId).setTrashed(true); } catch (e) {} }
    ghiDs_(ds.filter(function (x) { return x.id !== id; }));
  } finally { khoa.releaseLock(); }
  return choQuanTri_();
}

// Ghim / bỏ ghim: ghim → xuống cuối nhóm ghim; bỏ ghim → lên đầu nhóm thường
function qtGhim(mk, id, ghim) {
  kiemTra_(mk);
  const khoa = LockService.getScriptLock(); khoa.waitLock(20000);
  try {
    const ds = docDs_();
    const r = ds.filter(function (x) { return x.id === id; })[0];
    if (!r) throw new Error("Không tìm thấy công trình (có thể đã bị xoá).");
    const con = ds.filter(function (x) { return x !== r; });
    r.ghim = !!ghim;
    con.splice(con.filter(function (x) { return x.ghim; }).length, 0, r);
    ghiDs_(con);
  } finally { khoa.releaseLock(); }
  return choQuanTri_();
}

function qtThuTu(mk, ids) {
  kiemTra_(mk);
  const khoa = LockService.getScriptLock(); khoa.waitLock(20000);
  try {
    const ds = docDs_();
    const theoId = {}; ds.forEach(function (r) { theoId[r.id] = r; });
    const moi = ids.map(function (id) { return theoId[id]; }).filter(Boolean);
    ds.forEach(function (r) { if (moi.indexOf(r) < 0) moi.push(r); });
    ghiDs_(moi);
  } finally { khoa.releaseLock(); }
  return choQuanTri_();
}

/* =====================================================================
   ĐỐI TÁC (tab "Đối tác" ở trang quản trị, lưu ở trang tính "DoiTac")
   ===================================================================== */
const TEN_SHEET_DT = "DoiTac";
const COT_DT = ["id", "thuTu", "hien", "ten", "anhId", "anhUrl"];
const MAU_DT = [
  ["Sun Group", "sun-group.png"],
  ["Luklak Architects", "luklak.png"],
  ["Suhome", "suhome.png"],
  ["Khoa Trúc Việt", "khoa-truc-viet.png"],
  ["Sophia English Center", "sophia.png"],
  ["Lumi", "lumi.png"],
  ["T.A.T Green", "tat-green.png"]
];

function dtSheet_(tao) {
  const id = PropertiesService.getScriptProperties().getProperty("SHEET_ID");
  if (!id) throw new Error("Chưa chạy caiDat().");
  const ss = SpreadsheetApp.openById(id);
  let sh = ss.getSheetByName(TEN_SHEET_DT);
  if (!sh && tao) {
    sh = ss.insertSheet(TEN_SHEET_DT, ss.getSheets().length);
    sh.getRange(1, 1, 1, COT_DT.length).setValues([COT_DT]).setFontWeight("bold");
    sh.setFrozenRows(1);
    const rows = MAU_DT.map(function (m, i) { return [Utilities.getUuid(), i + 1, true, m[0], "", WEB + "anh/doi-tac/" + m[1]]; });
    sh.getRange(2, 1, rows.length, COT_DT.length).setValues(rows);
  }
  return sh;
}
function dtDoc_(tao) {
  const sh = dtSheet_(tao);
  if (!sh) return null;
  const v = sh.getDataRange().getValues(), dau = v.shift() || [];
  return v.filter(function (h) { return h[0]; }).map(function (h) {
    const r = {}; dau.forEach(function (c, i) { r[c] = h[i]; });
    r.hien = r.hien === true || String(r.hien).toUpperCase() === "TRUE";
    r.ten = String(r.ten); r.thuTu = Number(r.thuTu) || 0;
    return r;
  }).sort(function (a, b) { return a.thuTu - b.thuTu; });
}
function dtGhi_(ds) {
  const sh = dtSheet_(true);
  if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, COT_DT.length).clearContent();
  if (!ds.length) return;
  sh.getRange(2, 1, ds.length, COT_DT.length).setValues(ds.map(function (r, i) {
    r.thuTu = i + 1;
    return COT_DT.map(function (c) { return r[c] === undefined ? "" : r[c]; });
  }));
}
// Lỗi phần đối tác không được làm hỏng danh sách công trình; null = web dùng bản dự phòng
function dtChoWeb_() {
  try {
    const ds = dtDoc_(false);
    return ds && ds.filter(function (r) { return r.hien; }).map(function (r) { return { ten: r.ten, anh: linkAnh_(r, 480) }; });
  } catch (e) { return null; }
}
function dtChoQuanTri_() {
  return dtDoc_(true).map(function (r) { return { id: r.id, hien: r.hien, ten: r.ten, anh: linkAnh_(r, 480) }; });
}
// Sửa danh sách trong khoá rồi ghi lại
function dtSua_(mk, sua) {
  kiemTra_(mk);
  const khoa = LockService.getScriptLock(); khoa.waitLock(20000);
  try { const ds = dtDoc_(true); dtGhi_(sua(ds) || ds); return dtChoQuanTri_(); }
  finally { khoa.releaseLock(); }
}
function dtDanhSach(mk) {
  kiemTra_(mk);
  const khoa = LockService.getScriptLock(); khoa.waitLock(20000);
  try { return dtChoQuanTri_(); } finally { khoa.releaseLock(); }
}

// dt: {id?, ten, hien}; anh: {data(base64 PNG), mime} hoặc null. Đối tác mới nằm cuối.
function dtLuu(mk, dt, anh) {
  const ten = String((dt && dt.ten) || "").trim().slice(0, 150);
  if (!ten) throw new Error("Chưa nhập tên đối tác.");
  return dtSua_(mk, function (ds) {
    let r = dt.id ? ds.filter(function (x) { return x.id === dt.id; })[0] : null;
    if (dt.id && !r) throw new Error("Không tìm thấy đối tác (có thể đã bị xoá).");
    if (!r) { r = { id: Utilities.getUuid(), anhId: "", anhUrl: "" }; ds.push(r); }
    r.ten = ten; r.hien = dt.hien !== false;
    if (anh && anh.data) {
      if (anh.mime !== "image/png") throw new Error("Logo không đúng định dạng.");
      const bytes = Utilities.base64Decode(anh.data);
      if (bytes.length > 2 * 1024 * 1024) throw new Error("Logo quá lớn (tối đa 2MB).");
      const tep = DriveApp.getFolderById(PropertiesService.getScriptProperties().getProperty("FOLDER_ID"))
        .createFile(Utilities.newBlob(bytes, "image/png", "logo-" + ten.slice(0, 60) + ".png"));
      tep.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      if (r.anhId) { try { DriveApp.getFileById(r.anhId).setTrashed(true); } catch (e) {} }
      r.anhId = tep.getId(); r.anhUrl = "";
    }
    if (!r.anhId && !r.anhUrl) throw new Error("Đối tác mới cần có logo.");
  });
}
function dtXoa(mk, id) {
  return dtSua_(mk, function (ds) {
    const r = ds.filter(function (x) { return x.id === id; })[0];
    if (r && r.anhId) { try { DriveApp.getFileById(r.anhId).setTrashed(true); } catch (e) {} }
    return ds.filter(function (x) { return x.id !== id; });
  });
}
function dtThuTu(mk, ids) {
  return dtSua_(mk, function (ds) {
    const theo = {}; ds.forEach(function (r) { theo[r.id] = r; });
    const moi = ids.map(function (id) { return theo[id]; }).filter(Boolean);
    ds.forEach(function (r) { if (moi.indexOf(r) < 0) moi.push(r); });
    return moi;
  });
}

/* =====================================================================
   NHẬN XÉT KHÁCH HÀNG (tab "Nhận xét", lưu ở trang tính "NhanXet")
   Chỉ đưa lên web khi: khách đã đồng ý + đang bật hiện + đủ NX_TOI_THIEU.
   ===================================================================== */
const TEN_SHEET_NX = "NhanXet";
const COT_NX = ["id", "thuTu", "hien", "dongY", "ten", "chucVu", "congTy", "ctId", "congTrinh", "noiDung", "nguon", "sao", "thang"];
const NX_NGUON = ["google", "zalo", "email", "tructiep"];
const NX_TOI_THIEU = 3;

function nxSheet_(tao) {
  const id = PropertiesService.getScriptProperties().getProperty("SHEET_ID");
  if (!id) throw new Error("Chưa chạy caiDat().");
  const ss = SpreadsheetApp.openById(id);
  let sh = ss.getSheetByName(TEN_SHEET_NX);
  if (!sh && tao) {
    sh = ss.insertSheet(TEN_SHEET_NX, ss.getSheets().length);
    sh.getRange(1, 1, 1, COT_NX.length).setValues([COT_NX]).setFontWeight("bold");
    sh.setFrozenRows(1);
  }
  return sh;
}
function nxDoc_(tao) {
  const sh = nxSheet_(tao);
  if (!sh) return [];
  const v = sh.getDataRange().getDisplayValues(), dau = v.shift() || [];
  return v.filter(function (h) { return h[0]; }).map(function (h) {
    const r = {}; dau.forEach(function (c, i) { r[c] = h[i]; });
    r.hien = r.hien.toUpperCase() === "TRUE";
    r.dongY = r.dongY.toUpperCase() === "TRUE";
    r.thuTu = Number(r.thuTu) || 0; r.sao = Number(r.sao) || 0;
    return r;
  }).sort(function (a, b) { return a.thuTu - b.thuTu; });
}
function nxGhi_(ds) {
  const sh = nxSheet_(true);
  if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, COT_NX.length).clearContent();
  if (!ds.length) return;
  // định dạng văn bản để Sheet không hiểu nhầm lời nhận xét thành công thức / ngày tháng
  sh.getRange(2, 1, ds.length, COT_NX.length).setNumberFormat("@").setValues(ds.map(function (r, i) {
    r.thuTu = i + 1;
    return COT_NX.map(function (c) {
      const x = r[c];
      return x === true ? "TRUE" : x === false ? "FALSE" : x === undefined || x === null ? "" : String(x);
    });
  }));
}
// Tên công trình lấy theo danh sách hiện tại (đổi tên công trình thì nhận xét tự đổi theo)
function nxTenCT_(ds) {
  const theo = {};
  if (ds.some(function (r) { return r.ctId; })) docDs_().forEach(function (x) { theo[x.id] = x.ten; });
  return function (r) { return theo[r.ctId] || r.congTrinh; };
}
function nxChoWeb_() {
  try {
    const ds = nxDoc_(false).filter(function (r) { return r.hien && r.dongY; });
    if (ds.length < NX_TOI_THIEU) return [];
    const tenCT = nxTenCT_(ds);
    return ds.map(function (r) {
      return { ten: r.ten, chucVu: r.chucVu, congTy: r.congTy, congTrinh: tenCT(r), noiDung: r.noiDung,
               nguon: r.nguon, sao: r.sao, thang: r.thang };
    });
  } catch (e) { return null; }
}
function nxChoQuanTri_() {
  const ds = nxDoc_(true), tenCT = nxTenCT_(ds);
  return ds.map(function (r) {
    return { id: r.id, hien: r.hien, dongY: r.dongY, ten: r.ten, chucVu: r.chucVu, congTy: r.congTy, ctId: r.ctId,
             congTrinh: tenCT(r), noiDung: r.noiDung, nguon: r.nguon, sao: r.sao, thang: r.thang };
  });
}
function nxSua_(mk, sua) {
  kiemTra_(mk);
  const khoa = LockService.getScriptLock(); khoa.waitLock(20000);
  try { if (sua) { const ds = nxDoc_(true); nxGhi_(sua(ds) || ds); } return nxChoQuanTri_(); }
  finally { khoa.releaseLock(); }
}
function nxDanhSach(mk) { return nxSua_(mk, null); }

function nxLuu(mk, nx) {
  nx = nx || {};
  const lay = function (k, dai) { return String(nx[k] || "").trim().slice(0, dai); };
  const m = { ten: lay("ten", 100), chucVu: lay("chucVu", 100), congTy: lay("congTy", 150), ctId: lay("ctId", 60),
              congTrinh: lay("congTrinh", 300), noiDung: lay("noiDung", 1500), nguon: lay("nguon", 20), thang: lay("thang", 7) };
  if (!m.ten) throw new Error("Chưa nhập tên khách hàng.");
  if (!m.noiDung) throw new Error("Chưa nhập nội dung nhận xét.");
  if (NX_NGUON.indexOf(m.nguon) < 0) throw new Error("Chưa chọn nguồn nhận xét.");
  if (m.thang && !/^\d{4}-(0[1-9]|1[0-2])$/.test(m.thang)) throw new Error("Tháng nhận xét phải có dạng năm-tháng, ví dụ 2026-12.");
  m.sao = m.nguon === "google" ? Math.max(0, Math.min(5, Math.round(Number(nx.sao) || 0))) : 0;
  m.dongY = nx.dongY === true;
  m.hien = nx.hien === true;
  if (m.hien && !m.dongY) throw new Error("Khách chưa đồng ý thì chưa hiện lên web được. Hãy bỏ dấu Hiện hoặc xin phép khách trước.");
  return nxSua_(mk, function (ds) {
    let r = nx.id ? ds.filter(function (x) { return x.id === nx.id; })[0] : null;
    if (nx.id && !r) throw new Error("Không tìm thấy nhận xét (có thể đã bị xoá).");
    if (!r) { r = { id: Utilities.getUuid() }; ds.unshift(r); }   // nhận xét mới nằm đầu
    Object.keys(m).forEach(function (k) { r[k] = m[k]; });
  });
}
function nxHien(mk, id, hien) {
  return nxSua_(mk, function (ds) {
    const r = ds.filter(function (x) { return x.id === id; })[0];
    if (!r) throw new Error("Không tìm thấy nhận xét (có thể đã bị xoá).");
    if (hien && !r.dongY) throw new Error("Khách chưa đồng ý cho đăng – bấm Sửa để đánh dấu sau khi đã xin phép.");
    r.hien = !!hien;
  });
}
function nxXoa(mk, id) {
  return nxSua_(mk, function (ds) { return ds.filter(function (x) { return x.id !== id; }); });
}
function nxThuTu(mk, ids) {
  return nxSua_(mk, function (ds) {
    const theo = {}; ds.forEach(function (r) { theo[r.id] = r; });
    const moi = ids.map(function (id) { return theo[id]; }).filter(Boolean);
    ds.forEach(function (r) { if (moi.indexOf(r) < 0) moi.push(r); });
    return moi;
  });
}

/* =====================================================================
   THỐNG KÊ (tab "Thống kê", trang tính "ThongKe": mỗi ngày một dòng)
   Chỉ lưu số đếm, không lưu IP hay thông tin người xem.
   ===================================================================== */
const TEN_SHEET_TK = "ThongKe";
const COT_TK = ["ngay", "xem", "khach", "trangChu", "baiViet", "goi", "zalo", "email", "danhGia", "profile", "banVe",
                "google", "facebook", "zaloDen", "trucTiep", "khac"];
const TK_BAM = ["goi", "zalo", "email", "danhGia", "profile", "banVe"];
const TK_NGUON = ["google", "facebook", "zaloDen", "trucTiep", "khac"];

function tkSheet_(tao) {
  const ss = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty("SHEET_ID"));
  let sh = ss.getSheetByName(TEN_SHEET_TK);
  if (!sh && tao) {
    sh = ss.insertSheet(TEN_SHEET_TK, ss.getSheets().length);
    sh.getRange(1, 1, 1, COT_TK.length).setValues([COT_TK]).setFontWeight("bold");
    sh.setFrozenRows(1);
  }
  return sh;
}
function tkNgay_(d) { return Utilities.formatDate(d, "Asia/Ho_Chi_Minh", "yyyy-MM-dd"); }

function doPost(e) {
  const xong = ContentService.createTextOutput("ok");
  try {
    const raw = (e && e.postData && e.postData.contents) || "";
    if (raw.length > 300) return xong;
    const o = JSON.parse(raw), cot = [];
    if (o.l === "xem") {
      cot.push("xem", o.t === "baiViet" ? "baiViet" : "trangChu");
      if (o.k === 1) cot.push("khach");
      if (TK_NGUON.indexOf(o.n) >= 0) cot.push(o.n);
    } else if (TK_BAM.indexOf(o.l) >= 0) cot.push(o.l);
    else return xong;
    // chống bơm số: quá 120 lượt trong một phút thì bỏ qua
    const c = CacheService.getScriptCache(), kh = "tk" + Math.floor(Date.now() / 60000), n = Number(c.get(kh) || 0);
    if (n >= 120) return xong;
    c.put(kh, String(n + 1), 120);
    const khoa = LockService.getScriptLock();
    if (!khoa.tryLock(5000)) return xong;
    try {
      const sh = tkSheet_(true), nay = tkNgay_(new Date());
      let d = sh.getLastRow();
      if (d < 2 || sh.getRange(d, 1).getDisplayValue() !== nay) {
        sh.appendRow(["'" + nay].concat(COT_TK.slice(1).map(function () { return 0; })));
        d = sh.getLastRow();
      }
      const o2 = sh.getRange(d, 2, 1, COT_TK.length - 1), v = o2.getValues()[0];
      cot.forEach(function (k) { const i = COT_TK.indexOf(k) - 1; v[i] = (Number(v[i]) || 0) + 1; });
      o2.setValues([v]);
      SpreadsheetApp.flush();
    } finally { khoa.releaseLock(); }
  } catch (err) {}
  return xong;
}

// Trả các ngày có số liệu trong soNgay ngày gần nhất (mới nhất trước)
function tkXem(mk, soNgay) {
  kiemTra_(mk);
  soNgay = Math.max(1, Math.min(366, Number(soNgay) || 30));
  const sh = tkSheet_(false), moc = tkNgay_(new Date(Date.now() - (soNgay - 1) * 86400000));
  if (!sh) return [];
  const v = sh.getDataRange().getDisplayValues(), dau = v.shift() || [];
  return v.filter(function (h) { return h[0] && h[0] >= moc; }).map(function (h) {
    const r = {}; dau.forEach(function (c, i) { r[c] = i ? Number(h[i]) || 0 : h[i]; }); return r;
  }).reverse();
}
