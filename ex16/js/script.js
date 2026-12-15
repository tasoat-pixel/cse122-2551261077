// Bài 16 - Danh sách việc cần làm (To-do List)
// Dữ liệu được lưu trong mảng congViec; giao diện được cập nhật bằng thao tác DOM.

const formThem = document.getElementById('form-them');
const oNhap = document.getElementById('o-nhap');
const danhSach = document.getElementById('danh-sach');
const demViec = document.getElementById('dem-viec');

// Mảng trạng thái: mỗi công việc là { id, noiDung, daXong }
let congViec = [];
let boDemId = 0;

// ---------- Cập nhật bộ đếm ----------

function capNhatDem() {
  const soChuaXong = congViec.filter((cv) => !cv.daXong).length;
  demViec.textContent = `Còn ${soChuaXong} việc chưa hoàn thành`;
}

// ---------- Tạo phần tử DOM cho một công việc ----------

function taoPhanTu(cv) {
  const li = document.createElement('li');
  li.dataset.id = cv.id;
  if (cv.daXong) li.classList.add('done');

  const oKiem = document.createElement('span');
  oKiem.className = 'o-kiem';

  const noiDung = document.createElement('span');
  noiDung.className = 'noi-dung';
  noiDung.textContent = cv.noiDung; // textContent để tránh chèn mã HTML

  const nutXoa = document.createElement('button');
  nutXoa.type = 'button';
  nutXoa.className = 'nut-xoa';
  nutXoa.textContent = 'Xoá';

  li.append(oKiem, noiDung, nutXoa);
  return li;
}

// ---------- Các thao tác chính ----------

function themCongViec(noiDung) {
  const cv = { id: ++boDemId, noiDung: noiDung, daXong: false };
  congViec.push(cv);
  danhSach.appendChild(taoPhanTu(cv));
  capNhatDem();
}

function timCongViecTheoLi(li) {
  const id = Number(li.dataset.id);
  return congViec.find((cv) => cv.id === id);
}

function xoaCongViec(li) {
  const cv = timCongViecTheoLi(li);
  congViec = congViec.filter((item) => item !== cv);
  li.remove();
  capNhatDem();
}

function doiTrangThai(li) {
  const cv = timCongViecTheoLi(li);
  cv.daXong = !cv.daXong;
  li.classList.toggle('done', cv.daXong);
  capNhatDem();
}

// ---------- Lắng nghe sự kiện ----------

// Gửi form (bấm nút Thêm hoặc nhấn Enter)
formThem.addEventListener('submit', (e) => {
  e.preventDefault();
  const noiDung = oNhap.value.trim();
  if (noiDung === '') {
    oNhap.focus();
    return;
  }
  themCongViec(noiDung);
  oNhap.value = '';
  oNhap.focus();
});

// Ủy quyền sự kiện: một listener cho cả danh sách
danhSach.addEventListener('click', (e) => {
  const li = e.target.closest('li');
  if (!li) return;

  if (e.target.closest('.nut-xoa')) {
    xoaCongViec(li);
  } else {
    doiTrangThai(li);
  }
});

// ---------- Dữ liệu mẫu ban đầu ----------

themCongViec('Đọc chương HTML5 cơ bản');
themCongViec('Làm bài tập CSS Grid');
themCongViec('Quay video OBS nộp bài');
congViec[0].daXong = true;
danhSach.children[0].classList.add('done');
capNhatDem();
