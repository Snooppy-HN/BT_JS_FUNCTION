/**
 * IPO
 * Inp: + giá trị của điểm chuẩn, điểm môn 1-2-3,
 *      + giá trị KHU VỰC - ĐỐI TƯỢNG ƯU TIÊN lựa chọn từ dropdown
 *
 ** process (các bước của ch.tr):
 * TODO HÀM XÉT KẾT QUẢ THI - ketQuaXetTuyen
 * - Gắn vào button kết quả của UI
 * - Gọi các hàm con để lấy giá trị tính toán từ hàm con
 * - lấy giá trị inp
 *
 * B1:
 *? Hàm CON 1: tính điểm KHU VỰC ƯU TIÊN - diemKV_UuTien
 *
 * B2:
 *? Hàm CON 2: tính điểm ĐỐI TƯỢNG ƯU TIÊN - diemDT_UuTien
 *
 *TODO ==> Hàm CON: tính điểm ƯU TIÊN áp dụng được cho cả KHU VỰC VÀ ĐỐI TƯỢNG
 *
 * B3: tính tổng điểm ưu tiên - tongDiemUuTien
 *
 * B4: tính tổng điểm thi - tinhTongDiem
 *
 * B5:
 *? Dựa vào tổng điểm và các điểm thành phần đưa ra kết quả
 *
 * B6: Hiển thị kết quả UI
 *
 ** Outp: Kết quả: ĐẬU/ RỚT + TỔNG ĐIỂM
 */

//TODO LƯU BẢNG GIÁ TRỊ ĐIỂM ƯU TIÊN:
const KV_A = 2;
const KV_B = 1;
const KV_C = 0.5;

const DT_1 = 2.5;
const DT_2 = 1.5;
const DT_3 = 1;

// TODO main:

function ketQuaXetTuyen() {
  console.log("gắn sự kiện click");

  //? lấy giá trị người dùng inp từ form
  // lấy thẻ dropdown để đem đi kiểm tra điểm ưu tiên
  let kvUuTien = document.getElementById("InputKhuVuc").value;
  let dtUuTien = document.getElementById("InputDoiTuong").value;

  let diemChuan = document.getElementById("InputChuan").value;
  let diem1 = document.getElementById("InputMon1").value;
  let diem2 = document.getElementById("InputMon2").value;
  let diem3 = document.getElementById("InputMon3").value;

  //   console.log(diemChuan, diem1, diem2, diem3, kvUuTien, dtUuTien);

  //? B1:
  //  Tính điểm ưu tiên dựa theo khu vực
  let diemKhuVuc = 0;
  // console.log("Tính ĐIỂM ƯU TIÊN KV");
  diemKhuVuc = diem_UuTien(kvUuTien, KV_A, KV_B, KV_C);
  // console.log("🚀 ~ tinhTongDiem ~ diemKhuVuc:", diemKhuVuc);

  //? B2:
  //  Tính điểm ưu tiên dựa theo ĐỐI TƯỢNG
  let diemDoiTuong = 0;
  // console.log("Tính ĐIỂM ƯU TIÊN DT");
  diemDoiTuong = diem_UuTien(dtUuTien, DT_1, DT_2, DT_3);
  // console.log("🚀 ~ tinhTongDiem ~ diemDoiTuong:", diemDoiTuong);

  //? B3: tính điểm ưu tiên - tongDiemUuTien
  // console.log("Tính TỔNG ĐIỂM ƯU TIÊN");
  let tongDiemUuTien = 0;
  tongDiemUuTien = diemKhuVuc * 1 + diemDoiTuong * 1;
  // console.log("🚀 ~ tinhTongDiem ~ tongDiemUuTien:", tongDiemUuTien);

  //? B4: tính tổng điểm thi - tinhTongDiem
  let tinhTongDiem = 0;
  tinhTongDiem = diem1 * 1 + diem2 * 1 + diem3 * 1 + tongDiemUuTien;
  // console.log("🚀 ~ ketQuaXetTuyen ~ tinhTongDiem:", tinhTongDiem);

  //? ĐIỀU KIỆN KHI NHẬP ĐIỂM
  if (
    diemChuan < 0 ||
    diemChuan > 30 ||
    diem1 < 0 ||
    diem1 > 30 ||
    diem2 < 0 ||
    diem2 > 30 ||
    diem3 < 0 ||
    diem3 > 30
  ) {
    alert("Điểm nhập vào không hợp lệ. Vui lòng nhập lại!");
    return "";
  }

  //? B5: Dựa vào tổng điểm và các điểm thành phần đưa ra kết quả
  if (tinhTongDiem >= diemChuan && diem1 > 0 && diem2 > 0 && diem3 > 0) {
    //? B6: Hiển thị kết quả UI
    document.getElementById("txtNotify").innerHTML =
      "Kết quả: Đậu. Tổng điểm: " + tinhTongDiem;
  } else {
    document.getElementById("txtNotify").innerHTML =
      "Kết quả: Rớt. Tổng điểm: " + tinhTongDiem;
  }
}

/**
 *TODO CÁC HÀM CON
 */

//? ----------------------------------------------------
//TODO Hàm TÍNH ĐIỂM ƯU TIÊN THEO KHU VỰC/ THEO ĐỐI TƯỢNG
// inp: giaTriXetUuTien, giaTriUuTien_1, giaTriUuTien_2, giaTriUuTien_3,

function diem_UuTien(
  giaTriXetUuTien,
  giaTriUuTien_1,
  giaTriUuTien_2,
  giaTriUuTien_3,
) {
  let diemCongUuTien = 0;

  switch (giaTriXetUuTien) {
    case "1":
      diemCongUuTien = giaTriUuTien_1;
      break;

    //TODO ===================================================

    case "2":
      diemCongUuTien = giaTriUuTien_2;
      break;

    //TODO ===================================================

    case "3":
      diemCongUuTien = giaTriUuTien_3;
      break;

    //TODO ===================================================

    case "4":
      diemCongUuTien = 0;
      break;

    //TODO ===================================================

    default:
      break;
  }

  return diemCongUuTien;
}
