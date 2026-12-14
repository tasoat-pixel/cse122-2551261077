// Mảng dữ liệu đối tượng: mỗi phần tử là một kỳ quan
const kyQuan = [
    {
        ten: "Vịnh Hạ Long",
        anh: "images/1-vinh-ha-long.jpg",
        moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh."
    },
    {
        ten: "Hang Sơn Đoòng",
        anh: "images/2-son-doong.jpg",
        moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình."
    },
    {
        ten: "Thác Bản Giốc",
        anh: "images/3-thac-ban-gioc.jpg",
        moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng."
    },
    {
        ten: "Fansipan",
        anh: "images/4-fansipan.jpg",
        moTa: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai."
    },
    {
        ten: "Đồng bằng sông Cửu Long",
        anh: "images/5-mekong.jpg",
        moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam."
    },
    {
        ten: "Động Phong Nha",
        anh: "images/6-phong-nha.jpg",
        moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới."
    }
];

// Kết xuất các thẻ vào lưới
function hienThiKyQuan() {
    const luoi = document.querySelector(".luoi-ky-quan");

    luoi.innerHTML = kyQuan
        .map((kq, i) => `
            <article class="the">
                <img src="${kq.anh}" alt="${kq.ten}">
                <h2>${i + 1}. ${kq.ten}</h2>
                <p>${kq.moTa}</p>
            </article>
        `)
        .join("");
}

hienThiKyQuan();
