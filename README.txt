NeonSteam – Demo giao diện giống Steam
====================================

Cách chạy:
- Giải nén file .zip
- Mở file index.html bằng trình duyệt (Chrome, Edge, Firefox...)
- Không cần cài backend, không cần server – chạy 100% phía front-end

Tính năng:
- Giao diện dark / light mode (nút 🌓 trên thanh trên cùng)
- Tìm kiếm theo tên game, thể loại, tag
- Lọc theo:
  + Thể loại
  + Giá tối đa (slider)
  + Game đang giảm giá
  + Game “đã sở hữu” (demo)
  + Nền tảng (PC, Mobile, Controller)
- Sắp xếp:
  + Nổi bật
  + Giá tăng dần / giảm dần
  + Theo đánh giá
  + Theo tên A–Z
- Hero section với game nổi bật + random game
- Card game có:
  + Ảnh (dùng trực tiếp từ CDN, không cần tải file ảnh)
  + Thể loại, tag, rating, giá, discount
  + Nút Mua (thêm vào giỏ)
  + Nút Yêu thích
- Popup chi tiết game (modal)
- Giỏ hàng:
  + Thêm / bớt số lượng
  + Xóa item
  + Tính tổng tiền
  + Lưu vào localStorage
- Danh sách Yêu thích:
  + Thêm / xóa game
  + Thêm từ wishlist vào giỏ hàng
  + Lưu vào localStorage

Bạn có thể tự thêm game mới bằng cách mở file script.js và thêm object mới vào mảng `games`.
