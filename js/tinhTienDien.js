/**
 * IPO
 * Inp: + giá trị của HỌ TÊN chủ hộ, SỐ KW tiêu thụ
 *
 ** process (các bước của ch.tr):
 * TODO HÀM TÍNH TIỀN ĐIỆN - tinhTienDien
 * - Gắn vào button tính tiền điện của UI
 * - Gọi các hàm con để lấy giá trị tính toán từ hàm con
 * - lấy giá trị inp
 *
 * B1:
 *? Hàm CON 1: tính tiền kW - tienTheoKw
 *
 * B2:
 *? TÍNH TỔNG TIỀN - HIỂN THỊ UI
 *
 ** Outp: HỌ TÊN + Tiền điện
 */

//TODO LƯU BẢNG GIÁ ĐIỆN:

const GIA_50KW_DAU = 500;
const GIA_50KW_KE = 650;
const GIA_100KW_KE = 850;
const GIA_150KW_KE = 1100;
const GIA_KW_CONLAI = 1300;

// TODO main:

function tinhTienDien() {
  //? lấy giá trị người dùng inp từ form
  let hoTen = document.getElementById("InputName").value;
  let soDien = document.getElementById("InputSoDien").value;

  //  console.log(hoTen, soDien)

  //? B1: TÍNH TIỀN THEO KW --> TÍNH TỔNG TIỀN
  let tongBill = 0;
  tongBill = tinhTienTheoKw(
    soDien,
    GIA_50KW_DAU,
    GIA_50KW_KE,
    GIA_100KW_KE,
    GIA_150KW_KE,
    GIA_KW_CONLAI,
  );

  //? B2: HIỂN THỊ UI
  document.getElementById("txtNotify2").innerHTML =
    "Tên chủ hộ: " +
    hoTen +
    "<br>" +
    "Tiền điện: " +
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      currencyDisplay: "code",
    }).format(tongBill);
}

/**
 *TODO CÁC HÀM CON
 */

//? ----------------------------------------------------
//TODO tính tiền km
// inp: soKM, tham số đại diện bảng giá cước
function tinhTienTheoKw(
  soKw,
  gia50Kw_Dau,
  gia50Kw_Ke,
  gia100Kw_Ke,
  gia150Kw_Ke,
  giaKw_ConLai,
) {
  let tienTheoKw = 0;

  if (soKw > 0 && soKw <= 50) {
    console.log("50Kw đầu");
    tienTheoKw = gia50Kw_Dau * soKw;
  } else if (soKw > 50 && soKw <= 100) {
    console.log("50Kw kế (51 - 100Kw)");
    tienTheoKw = gia50Kw_Dau * 50 + (soKw - 50) * gia50Kw_Ke;
  } else if (soKw > 100 && soKw <= 200) {
    console.log("100Kw kế (101 - 200Kw)");
    tienTheoKw =
      gia50Kw_Dau * 50 + gia50Kw_Ke * 50 + (soKw - 100) * gia100Kw_Ke;
  } else if (soKw > 200 && soKw <= 350) {
    console.log("150Kw kế (201 - 350Kw)");
    tienTheoKw =
      gia50Kw_Dau * 50 +
      gia150Kw_Ke * 50 +
      gia100Kw_Ke * 100 +
      (soKw - 200) * gia150Kw_Ke;
  } else if (soKw > 350) {
    console.log("Số Kw còn lại (> 350Kw)");
    tienTheoKw =
      gia50Kw_Dau * 50 +
      gia50Kw_Ke * 50 +
      gia100Kw_Ke * 100 +
      gia150Kw_Ke * 150 +
      (soKw - 350) * giaKw_ConLai;
  } else {
    alert("Số Kw nhập vào không hợp lệ");
  }

  return tienTheoKw;
}
