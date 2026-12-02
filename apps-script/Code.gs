/**
 * SBFC – nhận form "Gửi yêu cầu" từ website.
 * Cách dùng: xem HUONG_DAN.md, mục 3.
 *  - Lưu mỗi yêu cầu thành một dòng trong trang tính "LienHe"
 *  - Gửi email báo cho công ty
 */
var EMAIL_NHAN = "sbfc.vn@gmail.com";   // email nhận thông báo
var TEN_TRANG  = "LienHe";

function doPost(e) {
  var p = (e && e.parameter) || {};
  var hoTen = cat_(p.hoTen, 100), dienThoai = cat_(p.dienThoai, 30),
      email = cat_(p.email, 120), noiDung = cat_(p.noiDung, 3000);
  if (!hoTen || !dienThoai || !noiDung) return traVe_({ ok: false, loi: "thieu" });

  var lock = LockService.getScriptLock();
  lock.tryLock(10000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName(TEN_TRANG) || ss.insertSheet(TEN_TRANG);
    if (sh.getLastRow() === 0) {
      sh.appendRow(["Thời gian", "Họ tên", "Điện thoại", "Email", "Nội dung"]);
      sh.getRange(1, 1, 1, 5).setFontWeight("bold");
      sh.setFrozenRows(1);
    }
    // thêm dấu ' để Sheet không tự hiểu công thức / số
    sh.appendRow([new Date(), "'" + hoTen, "'" + dienThoai, "'" + email, "'" + noiDung]);
  } finally {
    lock.releaseLock();
  }

  try {
    MailApp.sendEmail({
      to: EMAIL_NHAN,
      subject: "[Website SBFC] Yêu cầu tư vấn – " + hoTen,
      body: "Họ tên: " + hoTen + "\nĐiện thoại: " + dienThoai + "\nEmail: " + email + "\n\n" + noiDung,
      replyTo: /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ? email : EMAIL_NHAN
    });
  } catch (err) { /* hết hạn mức mail trong ngày thì vẫn đã lưu vào Sheet */ }

  return traVe_({ ok: true });
}

function doGet() { return traVe_({ ok: true, dichVu: "SBFC lien he" }); }

function cat_(s, n) { return String(s || "").trim().slice(0, n); }
function traVe_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
