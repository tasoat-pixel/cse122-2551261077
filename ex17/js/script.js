const form = document.getElementById('form-dk');
const hoTen = document.getElementById('ho-ten');
const email = document.getElementById('email');
const matKhau = document.getElementById('mat-khau');
const xacNhan = document.getElementById('xac-nhan');
const tbChung = document.getElementById('tb-chung');

// Biểu thức chính quy: có ký tự trước @, ít nhất một dấu chấm sau @
const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* ----- Các hàm kiểm tra: trả về chuỗi lỗi, hoặc '' nếu hợp lệ ----- */

function kiemTraHoTen(giaTri) {
  const v = giaTri.trim();
  if (v === '') return 'Họ và tên không được để trống (tối thiểu 2 ký tự)';
  if (v.length < 2) return 'Họ và tên phải có tối thiểu 2 ký tự';
  return '';
}

function kiemTraEmail(giaTri) {
  const v = giaTri.trim();
  if (v === '') return 'Email không được để trống';
  if (!v.includes('@')) return 'Email không hợp lệ (thiếu @)';
  const tenMien = v.split('@')[1];
  if (!tenMien) return 'Email không hợp lệ (thiếu tên miền)';
  if (!REGEX_EMAIL.test(v)) return 'Email không hợp lệ (ví dụ: ten@miền.vn)';
  return '';
}

function kiemTraMatKhau(giaTri) {
  if (giaTri === '') return 'Mật khẩu không được để trống';
  if (giaTri.length < 6) return 'Mật khẩu phải có ít nhất 6 ký tự';
  return '';
}

function kiemTraXacNhan(giaTri) {
  if (giaTri === '') return 'Vui lòng xác nhận mật khẩu';
  if (giaTri !== matKhau.value) return 'Mật khẩu xác nhận không khớp';
  return '';
}

/* ----- Hiển thị trạng thái ----- */

// Hiển thị lỗi: ô viền đỏ, dòng thông báo đỏ kèm dấu ✗
// Hợp lệ: ô viền xanh, dòng thông báo xanh kèm dấu ✓
function hienThi(oNhap, oThongBao, loi) {
  if (loi) {
    oNhap.classList.remove('ok');
    oNhap.classList.add('loi');
    oThongBao.className = 'tb loi';
    oThongBao.textContent = '✗ ' + loi;
  } else {
    oNhap.classList.remove('loi');
    oNhap.classList.add('ok');
    oThongBao.className = 'tb ok';
    oThongBao.textContent = '✓ Hợp lệ';
  }
}

/* ----- Danh sách các trường cần kiểm tra ----- */

const cacTruong = [
  {
    oNhap: hoTen,
    oThongBao: document.getElementById('tb-ho-ten'),
    kiemTra: () => kiemTraHoTen(hoTen.value)
  },
  {
    oNhap: email,
    oThongBao: document.getElementById('tb-email'),
    kiemTra: () => kiemTraEmail(email.value)
  },
  {
    oNhap: matKhau,
    oThongBao: document.getElementById('tb-mat-khau'),
    kiemTra: () => kiemTraMatKhau(matKhau.value)
  },
  {
    oNhap: xacNhan,
    oThongBao: document.getElementById('tb-xac-nhan'),
    kiemTra: () => kiemTraXacNhan(xacNhan.value)
  }
];

// Kiểm tra một trường, cập nhật giao diện, trả về true nếu hợp lệ
function kiemTraTruong(truong) {
  const loi = truong.kiemTra();
  hienThi(truong.oNhap, truong.oThongBao, loi);
  return loi === '';
}

/* ----- Kiểm tra ngay khi người dùng gõ (sự kiện input) ----- */

cacTruong.forEach(function (truong) {
  truong.oNhap.addEventListener('input', function () {
    kiemTraTruong(truong);
    tbChung.textContent = '';
    tbChung.className = 'tb';
  });
});

// Đổi mật khẩu thì xác nhận mật khẩu cũng cần kiểm tra lại
matKhau.addEventListener('input', function () {
  if (xacNhan.value !== '') {
    kiemTraTruong(cacTruong[3]);
  }
});

/* ----- Kiểm tra khi bấm nút Đăng ký ----- */

form.addEventListener('submit', function (suKien) {
  suKien.preventDefault();

  let tatCaHopLe = true;
  let truongLoiDauTien = null;

  cacTruong.forEach(function (truong) {
    if (!kiemTraTruong(truong)) {
      tatCaHopLe = false;
      if (truongLoiDauTien === null) {
        truongLoiDauTien = truong.oNhap;
      }
    }
  });

  if (!tatCaHopLe) {
    tbChung.className = 'tb loi';
    tbChung.textContent = '✗ Vui lòng sửa các trường báo lỗi trước khi đăng ký.';
    truongLoiDauTien.focus();
    return;
  }

  tbChung.className = 'tb ok';
  tbChung.textContent = '✓ Đăng ký thành công!';
});
