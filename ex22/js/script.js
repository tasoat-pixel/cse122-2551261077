const body = document.body;
const nutGat = document.getElementById('nutGat');
const trangThai = document.getElementById('trangThai');

function capNhatTrangThai() {
  const dangToi = body.classList.contains('toi');
  nutGat.setAttribute('aria-pressed', dangToi ? 'true' : 'false');
  trangThai.textContent = dangToi
    ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
    : 'Đây là giao diện ở chế độ SÁNG (đang tắt).';
}

nutGat.addEventListener('click', function () {
  body.classList.toggle('toi');
  capNhatTrangThai();
});

capNhatTrangThai();
