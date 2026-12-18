const form = document.getElementById('frmClub');
const ketQua = document.getElementById('ketQua');

// Khi gửi biểu mẫu: chặn việc tải lại trang và kiểm tra các trường bắt buộc
form.addEventListener('submit', function (suKien) {
  suKien.preventDefault();

  // checkValidity() trả về true nếu mọi trường bắt buộc đều hợp lệ
  if (!form.checkValidity()) {
    // Hiện trạng thái lỗi trên từng ô và đưa tiêu điểm tới ô sai đầu tiên
    form.reportValidity();
    ketQua.hidden = true;
    return;
  }

  // Hợp lệ: ghi kết quả và hiện hộp thông báo
  const hoTen = document.getElementById('hoTen').value.trim();
  const maSV = document.getElementById('maSV').value.trim();
  const lop = document.getElementById('lop').value;

  ketQua.textContent = 'Đăng ký thành công: ' + hoTen + ' (MSV ' + maSV + ' – ' + lop + ')';
  ketQua.hidden = false;
});

// Khi bấm Nhập lại: nút reset xóa dữ liệu, còn hộp thông báo phải được ẩn
form.addEventListener('reset', function () {
  ketQua.hidden = true;
  ketQua.textContent = '';
});
