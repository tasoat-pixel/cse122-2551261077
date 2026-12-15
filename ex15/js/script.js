// Bài 15 - Máy tính bỏ túi
// Tính biểu thức bằng thuật toán chuyển sang dạng hậu tố (shunting-yard),
// KHÔNG dùng eval() để đảm bảo an toàn.

const elPhepTinh = document.getElementById('phep-tinh');
const elKetQua = document.getElementById('ket-qua');

const DO_UU_TIEN = { '+': 1, '-': 1, '*': 2, '/': 2, '%': 2 };
const MAX_CHU_SO = 15;

// Trạng thái
let tokens = [];      // Các phần tử đã chốt: số (chuỗi), toán tử, ngoặc
let so = '';          // Số đang nhập dở
let vuaTinh = false;  // Vừa bấm "=" và đang hiển thị kết quả
let loi = false;      // Đang hiển thị thông báo lỗi
let ketQuaChuoi = '0';
let hienPhep = '';    // Dòng biểu thức hiển thị khi đã bấm "="

// ---------- Hàm hỗ trợ ----------

function laToanTu(t) {
  return t === '+' || t === '-' || t === '*' || t === '/' || t === '%' || t === '(';
}

function hienThiKyHieu(t) {
  if (t === '*') return '×';
  if (t === '/') return '÷';
  if (t === '-') return '−';
  return t;
}

function soNgoacMo() {
  let dem = 0;
  for (const t of tokens) {
    if (t === '(') dem++;
    else if (t === ')') dem--;
  }
  return dem;
}

function datLai() {
  tokens = [];
  so = '';
  vuaTinh = false;
  loi = false;
  ketQuaChuoi = '0';
  hienPhep = '';
}

function dinhDangKetQua(n) {
  if (!isFinite(n)) throw new Error('Kết quả không hợp lệ');
  // Làm tròn để tránh sai số dấu phẩy động, ví dụ 0.1 + 0.2
  return String(Number(n.toPrecision(12)));
}

// ---------- Tính toán ----------

function thucHien(toanTu, a, b) {
  switch (toanTu) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/':
      if (b === 0) throw new Error('Chia cho 0');
      return a / b;
    case '%':
      if (b === 0) throw new Error('Chia cho 0');
      return a % b;
    default:
      throw new Error('Toán tử lạ');
  }
}

// Tính giá trị mảng tokens (dạng trung tố) bằng shunting-yard
function tinhBieuThuc(danhSach) {
  const hauTo = [];
  const stackToan = [];

  for (const t of danhSach) {
    if (t === '(') {
      stackToan.push(t);
    } else if (t === ')') {
      while (stackToan.length && stackToan[stackToan.length - 1] !== '(') {
        hauTo.push(stackToan.pop());
      }
      if (!stackToan.length) throw new Error('Ngoặc không khớp');
      stackToan.pop();
    } else if (DO_UU_TIEN[t] !== undefined) {
      while (
        stackToan.length &&
        stackToan[stackToan.length - 1] !== '(' &&
        DO_UU_TIEN[stackToan[stackToan.length - 1]] >= DO_UU_TIEN[t]
      ) {
        hauTo.push(stackToan.pop());
      }
      stackToan.push(t);
    } else {
      hauTo.push(t); // số
    }
  }

  while (stackToan.length) {
    const t = stackToan.pop();
    if (t === '(') throw new Error('Ngoặc không khớp');
    hauTo.push(t);
  }

  // Tính biểu thức hậu tố
  const stackSo = [];
  for (const t of hauTo) {
    if (DO_UU_TIEN[t] !== undefined) {
      const b = stackSo.pop();
      const a = stackSo.pop();
      if (a === undefined || b === undefined) throw new Error('Biểu thức thiếu số');
      stackSo.push(thucHien(t, a, b));
    } else {
      stackSo.push(parseFloat(t));
    }
  }

  if (stackSo.length !== 1 || isNaN(stackSo[0])) throw new Error('Biểu thức sai');
  return stackSo[0];
}

// Chốt biểu thức và tính kết quả khi bấm "="
function ketThuc() {
  if (so !== '') {
    tokens.push(so);
    so = '';
  }

  // Bỏ toán tử hoặc dấu "(" thừa ở cuối
  while (tokens.length && laToanTu(tokens[tokens.length - 1])) {
    tokens.pop();
  }
  if (!tokens.length) return;

  // Tự đóng ngoặc còn thiếu
  let thieu = soNgoacMo();
  while (thieu > 0) {
    tokens.push(')');
    thieu--;
  }

  const bieuThucHienThi = tokens.map(hienThiKyHieu).join(' ');

  try {
    const ketQua = tinhBieuThuc(tokens);
    ketQuaChuoi = dinhDangKetQua(ketQua);
    loi = false;
    vuaTinh = true;
  } catch (err) {
    ketQuaChuoi = 'Lỗi';
    loi = true;
    vuaTinh = false;
  }

  hienPhep = bieuThucHienThi + ' =';
  tokens = [];
}

// ---------- Xử lý phím ----------

function xuLyPhim(phim) {
  // Nếu đang có lỗi, mọi phím (trừ C) sẽ bắt đầu phép tính mới
  if (loi) {
    datLai();
    if (phim === 'C') {
      capNhatManHinh();
      return;
    }
  }

  if (phim === 'C') {
    datLai();
  }

  else if (phim === 'Backspace') {
    if (vuaTinh) return;
    if (so !== '') so = so.slice(0, -1);
  }

  else if (/^[0-9]$/.test(phim)) {
    if (vuaTinh) datLai();
    if (tokens.length && tokens[tokens.length - 1] === ')') return;
    if (so.length >= MAX_CHU_SO) return;
    so = so === '0' ? phim : so + phim;
  }

  else if (phim === '.') {
    if (vuaTinh) datLai();
    if (tokens.length && tokens[tokens.length - 1] === ')') return;
    if (so.includes('.')) return;
    so = so === '' ? '0.' : so + '.';
  }

  else if (phim === '(') {
    if (vuaTinh) datLai();
    if (so !== '') return;
    if (tokens.length && tokens[tokens.length - 1] === ')') return;
    tokens.push('(');
  }

  else if (phim === ')') {
    if (vuaTinh) return;
    if (so !== '') {
      tokens.push(so);
      so = '';
    }
    if (soNgoacMo() <= 0) return;
    if (!tokens.length || laToanTu(tokens[tokens.length - 1])) return;
    tokens.push(')');
  }

  else if (phim === '=') {
    if (vuaTinh) return;
    ketThuc();
  }

  else if (phim === '+' || phim === '-' || phim === '*' || phim === '/' || phim === '%') {
    if (vuaTinh) {
      // Tiếp tục tính từ kết quả vừa có
      so = ketQuaChuoi;
      vuaTinh = false;
      tokens = [];
      hienPhep = '';
    }

    if (so !== '') {
      tokens.push(so);
      so = '';
      tokens.push(phim);
    } else {
      if (!tokens.length) return;                 // Không bắt đầu bằng toán tử
      const cuoi = tokens[tokens.length - 1];
      if (cuoi === '(') return;                   // Không có toán tử ngay sau "("
      if (laToanTu(cuoi)) tokens.pop();           // Thay toán tử vừa bấm
      tokens.push(phim);
    }
  }

  capNhatManHinh();
}

// ---------- Hiển thị ----------

function capNhatManHinh() {
  if (vuaTinh || loi) {
    elPhepTinh.textContent = hienPhep;
    elKetQua.textContent = ketQuaChuoi;
    return;
  }

  const phanBieuThuc = tokens.map(hienThiKyHieu).join(' ');
  let dong = phanBieuThuc;
  if (so !== '') dong = dong ? dong + ' ' + so : so;

  elPhepTinh.textContent = dong;
  elKetQua.textContent = so !== '' ? so : '0';
}

// ---------- Lắng nghe sự kiện ----------

// Bấm nút trên giao diện
document.querySelector('.ban-phim').addEventListener('click', (e) => {
  const nut = e.target.closest('button');
  if (!nut) return;
  xuLyPhim(nut.dataset.key);
});

// Bấm phím trên bàn phím máy tính
document.addEventListener('keydown', (e) => {
  let phim = null;

  if (/^[0-9]$/.test(e.key)) phim = e.key;
  else if (['+', '-', '*', '/', '%', '(', ')', '='].includes(e.key)) phim = e.key;
  else if (e.key === '.' || e.key === ',') phim = '.';
  else if (e.key === 'Enter') phim = '=';
  else if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') phim = 'C';
  else if (e.key === 'Backspace') phim = 'Backspace';

  if (phim === null) return;
  if (phim === '/') e.preventDefault(); // tránh mở thanh tìm kiếm của trình duyệt

  xuLyPhim(phim);
});

capNhatManHinh();
