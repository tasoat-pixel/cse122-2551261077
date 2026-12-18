// Gán ảnh GIF cho một ô: so từ 0 đến 9 sẽ là images/00.gif ... images/09.gif
function ganAnhSo(idAnh, so) {
  document.getElementById(idAnh).src = 'images/0' + so + '.gif';
}

// Tách một số 0–99 thành hai chữ số: hàng chục và hàng đơn vị
function hienThiHaiSo(idChuc, idDon, n) {
  ganAnhSo(idChuc, Math.floor(n / 10));
  ganAnhSo(idDon, n % 10);
}

// Lời chào theo giờ hệ thống
function loiChao(gio) {
  // Dùng mã Unicode để chữ có dấu luôn đúng, không phụ thuộc cách lưu file
  if (gio < 12) return 'Ch\u00e0o bu\u1ed5i s\u00e1ng';
  if (gio < 18) return 'Ch\u00e0o bu\u1ed5i chi\u1ec1u';
  return 'Ch\u00e0o bu\u1ed5i t\u1ed1i';
}

function capNhat() {
  const bayGio = new Date();
  const gio = bayGio.getHours();
  const phut = bayGio.getMinutes();
  const giay = bayGio.getSeconds();

  hienThiHaiSo('gio-chuc', 'gio-don', gio);
  hienThiHaiSo('phut-chuc', 'phut-don', phut);
  hienThiHaiSo('giay-chuc', 'giay-don', giay);

  // Dấu hai chấm nhấp nháy: hiện ở giây chẵn, ẩn ở giây lẻ
  const trangThai = giay % 2 === 0 ? 'visible' : 'hidden';
  document.getElementById('dau-1').style.visibility = trangThai;
  document.getElementById('dau-2').style.visibility = trangThai;

  document.getElementById('loi-chao').textContent = loiChao(gio);
}

// Cập nhật ngay khi tải trang, sau đó mỗi 1000 ms (1 giây)
capNhat();
setInterval(capNhat, 1000);
