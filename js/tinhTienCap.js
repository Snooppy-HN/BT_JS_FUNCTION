//TODO ẨN/HIỆN Ô NHẬP SỐ KẾT NỐI
function showConnect() {
  let x = document.getElementById("InputLoaiKH").value;
  if (x == "2") {
    document.getElementById("inpConnect").style.display = "block";
  } else {
    document.getElementById("inpConnect").style.display = "none";
  }
}

/**
 * IPO
 * Inp: + giá trị LOẠI KHÁCH HÀNG được lựa chọn từ dropdown
 *      + giá trị của MÃ KHÁCH HÀNG, SỐ KÊNH CAO CẤP, SỐ KẾT NỐI
 *
 *
 ** process (các bước của ch.tr):
 * TODO HÀM TÍNH TIỀN CÁP - tinhTienCap
 * - Gắn vào button tính tiền cáp của UI
 * - Gọi các hàm con để lấy giá trị tính toán từ hàm con
 * - lấy giá trị inp
 *
 * B1:
 *? tính tiền cáp - tinhTienCap
 *
 * B2:
 *? HIỂN THỊ UI
 *
 ** Outp: MÃ KH + TIỀN CÁP
 */

//TODO LƯU MỨC GIÁ TÍNH TIỀN CÁP:
//nhà dân
const PHI_HD_DAN = 4.5;
const PHI_DV_DAN = 20.5;
const PHI_KENH_DAN = 7.5;

//doanh nghiệp
const PHI_HD_DN = 15;
const PHI_DV_10CONN_DAU = 75;
const PHI_DV_CONN_THEM = 5;
const PHI_KENH_DN = 50;

// TODO main:

function tinhTienCap() {
  //? lấy giá trị người dùng inp từ form
  let loaiKH = document.getElementById("InputLoaiKH").value;
  let maKH = document.getElementById("inpMaKH").value;
  let soKenh = document.getElementById("inpChannel").value;
  let soKetNoi = document.getElementById("inpConnect").value;

  //? B1: TÍNH TIỀN CÁP THEO LOẠI KH
  let tongTienCap = 0;
  if (soKenh >= 0 && soKetNoi >= 0) {
    if (loaiKH == 1) {
      tongTienCap = PHI_HD_DAN * 1 + PHI_DV_DAN * 1 + PHI_KENH_DAN * soKenh;
    } else {
      if (soKetNoi > 10) {
        tongTienCap =
          PHI_HD_DN * 1 +
          PHI_DV_10CONN_DAU * 1 +
          PHI_DV_CONN_THEM * (soKetNoi - 10) +
          PHI_KENH_DN * soKenh;
      } else {
        tongTienCap =
          PHI_HD_DN * 1 + PHI_DV_10CONN_DAU * 1 + PHI_KENH_DN * soKenh;
      }
    }
  } else {
    alert("Số Kênh hoặc số Kết nối nhập vào không hợp lệ");
  }

  //? B2: HIỂN THỊ UI
  document.getElementById("txtNotify4").innerHTML =
    "Mã khách hàng: " +
    maKH +
    "<br>" +
    "Tiền cáp: " +
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(tongTienCap);
}
