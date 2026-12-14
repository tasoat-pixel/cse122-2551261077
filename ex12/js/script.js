// Tên thứ trong tuần được Intl lấy theo locale vi-VN
const dinhDangThu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

// Viết hoa chữ cái đầu của một chuỗi
function vietHoaChuDau(chuoi) {
  return chuoi.charAt(0).toUpperCase() + chuoi.slice(1);
}

// Hiển thị lời chào theo giờ thực tế của máy tính
function capNhatLoiChao() {
  const gio = new Date().getHours();
  let loi;
  if (gio < 12) {
    loi = 'Chào buổi sáng!';
  } else if (gio < 18) {
    loi = 'Chào buổi chiều!';
  } else {
    loi = 'Chào buổi tối!';
  }
  document.getElementById('loi-chao').textContent = loi;
}

// Cập nhật tờ lịch theo ngày, tháng, năm
function capNhatLich(ngay, thang, nam) {
  const loiChao = document.getElementById('loi-chao');

  // Tháng trong JavaScript bắt đầu từ 0, nên trừ 1
  const ngayDaChon = new Date(nam, thang - 1, ngay);

  // Kiểm tra ngày có tồn tại không, ví dụ 31/2 sẽ bị đổi thành tháng khác
  const hopLe = ngayDaChon.getFullYear() === nam &&
                ngayDaChon.getMonth() === thang - 1 &&
                ngayDaChon.getDate() === ngay;

  if (!hopLe) {
    loiChao.textContent = 'Ngày không hợp lệ, vui lòng nhập lại.';
    loiChao.classList.add('loi');
    return;
  }

  loiChao.classList.remove('loi');
  document.querySelector('#ket-qua .nam').textContent = nam;
  document.querySelector('#ket-qua .thang').textContent = `Tháng ${thang}`;
  document.querySelector('#ket-qua .ngay').textContent = ngay;
  document.querySelector('#ket-qua .thu').textContent = vietHoaChuDau(dinhDangThu.format(ngayDaChon));
  capNhatLoiChao();
}

// Xử lý khi bấm nút In lịch: chặn tải lại trang
document.getElementById('form-lich').addEventListener('submit', function (su_kien) {
  su_kien.preventDefault();

  const ngay = parseInt(document.getElementById('nhap-ngay').value, 10);
  const thang = parseInt(document.getElementById('nhap-thang').value, 10);
  const nam = parseInt(document.getElementById('nhap-nam').value, 10);

  capNhatLich(ngay, thang, nam);
});

// Khi mở trang lần đầu: hiển thị ngày mặc định và lời chào
capNhatLich(24, 12, 2026);
