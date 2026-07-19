/**
 * IPO
 * Inp: + giá trị của HỌ TÊN, TỔNG THU NHẬP NĂM, SỐ NGƯỜI PHỤ THUỘC
 *      + Gía trị được tính toán Thu nhập chịu thuế
 *
 ** process (các bước của ch.tr):
 * TODO HÀM TÍNH TIỀN THUẾ - tinhThue
 * - Gắn vào button tính tiền thuế của UI
 * - Gọi các hàm con để lấy giá trị tính toán từ hàm con
 * - lấy giá trị inp
 *
 * B1:
 *? Hàm CON 1: tính Thu nhập chịu thuế - tinhTNChiuThue
 *
 * B2:
 *? Hàm CON 2: tính tiền Thuế - thueTheoTheSuat
 *
 * B3:
 *? TÍNH TỔNG THUẾ -  HIỂN THỊ UI
 *
 ** Outp: HỌ TÊN + Tìền thuế

 */

//TODO LƯU BẢNG TÍNH THUẾ THEO THU NHẬP CHỊU THUẾ:

const THUE_DEN_60 = 0.05;
const THUE_60_120 = 0.1;
const THUE_120_210 = 0.15;
const THUE_210_384 = 0.2;
const THUE_384_624 = 0.25;
const THUE_624_960 = 0.3;
const THUE_TREN_960 = 0.35;

// TODO main:

function tinhThue() {
  //? lấy giá trị người dùng inp từ form
  let hoTen = document.getElementById("inpName").value;
  let thuNhap = document.getElementById("inpThuNhap").value;
  let soNguoi = document.getElementById("inpPhuThuoc").value;

  //  console.log(hoTen, thuNhap, soNguoi)

  //? B1: TÍNH THU NHẬP CHỊU THUẾ
  let tienTNChiuThue = 0;
  tienTNChiuThue = tinhTNChiuThue(thuNhap, soNguoi);
  console.log("🚀 ~ tinhThue ~ tienTNChiuThue:", tienTNChiuThue);

  //? B2: TÍNH TIỀN THUẾ
  let tienThue = 0;
  tienThue = thueTheoTheSuat(
    tienTNChiuThue,
    THUE_DEN_60,
    THUE_60_120,
    THUE_120_210,
    THUE_210_384,
    THUE_384_624,
    THUE_624_960,
    THUE_TREN_960,
  );
  console.log("🚀 ~ tinhThue ~ tienThue:", tienThue);

  //? B3: HIỂN THỊ UI
  document.getElementById("txtNotify3").innerHTML =
    "Họ & tên: " +
    hoTen +
    "<br>" +
    "Tổng tiền thuế thu nhập cá nhân: " +
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      currencyDisplay: "code",
    }).format(tienThue);
}

/**
 *TODO CÁC HÀM CON
 */

//? ----------------------------------------------------
//TODO tính Thu nhập chịu thuế - tinhTNChiuThue
// inp: thuNhapNam, nguoiPhuThuoc

function tinhTNChiuThue(thuNhapNam, nguoiPhuThuoc) {
  let thuNhapChiuThue = 0;

  if (thuNhapNam > 0 && nguoiPhuThuoc >= 0) {
    thuNhapChiuThue = thuNhapNam - 4000000 - nguoiPhuThuoc * 1600000;
  } else {
    alert("Thông tin nhập vào không hợp lệ");
  }

  return thuNhapChiuThue;
}

//? ----------------------------------------------------
//TODO tính tiền Thuế - thueTheoTheSuat
// inp:   thuNhapChiuThue, thueSuat_Den_60, thueSuat_60_120, thueSuat_120_210, thueSuat_210_384, thueSuat_384_624, thueSuat_624_960 thueSuat_Tren_960

function thueTheoTheSuat(
  thuNhapChiuThue,
  thueSuat_Den_60,
  thueSuat_60_120,
  thueSuat_120_210,
  thueSuat_210_384,
  thueSuat_384_624,
  thueSuat_624_960,
  thueSuat_Tren_960,
) {
  let tienChiuThue = 0;

  if (thuNhapChiuThue > 0 && thuNhapChiuThue <= 60000000) {
    console.log("Thu nhập đến 60tr");
    tienChiuThue = thueSuat_Den_60 * thuNhapChiuThue;
  } else if (thuNhapChiuThue > 60000000 && thuNhapChiuThue <= 120000000) {
    console.log("Thu nhập trên 60tr đến 120tr");
    tienChiuThue =
      thueSuat_Den_60 * 60000000 +
      thueSuat_60_120 * (thuNhapChiuThue - 60000000);
  } else if (thuNhapChiuThue > 120000000 && thuNhapChiuThue <= 210000000) {
    console.log("Thu nhập trên 120tr đến 210tr");
    tienChiuThue =
      thueSuat_Den_60 * 60000000 +
      thueSuat_60_120 * 60000000 +
      thueSuat_120_210 * (thuNhapChiuThue - 120000000);
  } else if (thuNhapChiuThue > 210000000 && thuNhapChiuThue <= 384000000) {
    console.log("Thu nhập trên 210tr đến 384tr");
    tienChiuThue =
      thueSuat_Den_60 * 60000000 +
      thueSuat_60_120 * 60000000 +
      thueSuat_120_210 * 90000000 +
      thueSuat_210_384 * (thuNhapChiuThue - 210000000);
  } else if (thuNhapChiuThue > 384000000 && thuNhapChiuThue <= 624000000) {
    console.log("Thu nhập trên 384tr đến 624tr");
    tienChiuThue =
      thueSuat_Den_60 * 60000000 +
      thueSuat_60_120 * 60000000 +
      thueSuat_120_210 * 90000000 +
      thueSuat_210_384 * 174000000 +
      thueSuat_384_624 * (thuNhapChiuThue - 384000000);
  } else if (thuNhapChiuThue > 624000000 && thuNhapChiuThue <= 960000000) {
    console.log("Thu nhập trên 624tr đến 960tr");
    tienChiuThue =
      thueSuat_Den_60 * 60000000 +
      thueSuat_60_120 * 60000000 +
      thueSuat_120_210 * 90000000 +
      thueSuat_210_384 * 174000000 +
      thueSuat_384_624 * 240000000 +
      thueSuat_624_960 * (thuNhapChiuThue - 624000000);
  } else if (thuNhapChiuThue > 960000000) {
    console.log("Thu nhập trên 960tr");
    tienChiuThue =
      thueSuat_Den_60 * 60000000 +
      thueSuat_60_120 * 60000000 +
      thueSuat_120_210 * 90000000 +
      thueSuat_210_384 * 174000000 +
      thueSuat_384_624 * 240000000 +
      thueSuat_624_960 * 336000000 +
      thueSuat_Tren_960 * (thuNhapChiuThue - 960000000);
  }

  return tienChiuThue;
}
