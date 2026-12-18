export const CHANGELOG_ENTRIES = [
  {
    version: "V2.19",
    badge: "Mới nhất",
    summary: "Tối giản giao diện: bỏ thanh lọc phòng trên điện thoại; thẻ chọn phòng chỉ hiện tên phòng với màu xanh lá (trống) và xám (đã có lịch); rút gọn nút PC thành Tuần / Ngày; bỏ chữ + Đặt khi rê chuột ở ô trống; gộp thẻ lịch học theo thời lượng bằng rowSpan ở chế độ Ngày."
  },
  {
    version: "V2.18",
    badge: "",
    summary: "Sửa lỗi Khôi phục sau khi Đổi lịch (hoàn tác đồng thời cả 2 ca qua swapPair); nâng cấp hộp thoại đặt phòng chọn thời gian trước và báo phòng Trống/Đang bận trực quan; thêm chip lọc nhanh Phòng trên điện thoại; thêm chế độ Xem Ngày (theo Phòng) và làm gọn thẻ trên bảng Tuần PC."
  },
  {
    version: "V2.17",
    badge: "",
    summary: "Cập nhật logic Đổi lịch: chỉ hoán đổi Giáo viên và Môn học giữa 2 ca (cùng hoặc khác ngày), giữ nguyên phòng, thứ/ngày, giờ, thời lượng và các thông tin còn lại; tăng cỡ chữ thông báo toast lên text-base rõ ràng hơn."
  },
  {
    version: "V2.16",
    badge: "",
    summary: "Nâng vị trí thông báo toast lên bottom-32 khi đang ở chế độ đổi lịch và đồng bộ trạng thái đáy để thông báo không bị thanh chọn lịch che khuất."
  },
  {
    version: "V2.15",
    badge: "",
    summary: "Sửa lỗi logic đổi chéo phòng giữa 2 lịch, xóa viền chọn ngay sau khi đổi xong, thêm khoảng đệm đáy để thanh chọn không che thẻ lịch cuối và tối ưu hộp thoại xác nhận."
  },
  {
    version: "V2.14",
    badge: "",
    summary: "Thêm nút Đổi lịch trong hộp thoại sửa lịch, chế độ chạm chọn lịch bất kỳ kèm nút Thoát."
  },
  {
    version: "V2.13",
    badge: "",
    summary: "Sửa lỗi bấm Đóng góp trên iPhone làm ngăn kéo lùi vào nhưng không hiện hộp thoại do thứ tự đóng ngăn kéo và tầng hiển thị modal."
  },
  {
    version: "V2.12",
    badge: "",
    summary: "Bổ sung cơ chế nạp nhật ký phiên bản an toàn và đồng bộ hiển thị hộp thoại Đóng góp."
  },
  {
    version: "V2.11",
    badge: "",
    summary: "Đổi tên Credit thành Đóng góp, ghi Thanh Vủ & Gemini, tách nhật ký phiên bản sang js/changelog.js và chuẩn hóa quy ước phiên bản V2.11, V2.12, V2.13..."
  },
  {
    version: "V2.10",
    badge: "",
    summary: "Khóa zoom qua thẻ viewport cho webapp và thêm tab Nhật ký phiên bản trong hộp thoại Đóng góp."
  },
  {
    version: "V2.9",
    badge: "",
    summary: "Sửa lỗi: Tinh chỉnh trạng thái chạm và bộ đếm ẩn/hiện ngăn kéo phải trên thiết bị di động."
  },
  {
    version: "V2.8",
    badge: "",
    summary: "Sửa lỗi: Loại bỏ xung đột pushState/popstate gây tự đóng giao diện trên trình duyệt di động."
  },
  {
    version: "V2.7",
    badge: "",
    summary: "Tính năng & chỉnh sửa: Tách riêng hai dropdown checkbox Giáo viên và Môn học theo lưới 1x2, lọc giao nhau, bỏ lọc phòng, dãn nút Xóa bộ lọc và đặt nút Đóng góp cuối cụm bên phải trên PC."
  }
];
