# IN4203 - Kiểm tra thực hành - Đề số 01

- Họ và tên: Dương Nhất Huy
- MSSV: 0024419452
- Lớp: ĐHCNTT24E-IT

## Phần 1. Chức năng đã làm

Ghi "xong", "một phần" hoặc "chưa làm".

| TT | Chức năng | Kết quả |
|---|---|---|
| 1 | Mở ứng dụng |xong |
| 2 | Thẻ homestay |xong |
| 3 | Danh sách |xong |
| 4 | Tìm kiếm | xong|
| 5 | Chi tiết |xong |
| 6 | Đặt phòng |xong |
| 7 | Xác nhận | xong|
| 8 | Cử chỉ |xong |

## Phần 2. Ý tưởng của em
1. Tên chức năng

Lọc homestay theo ngân sách.

2. Chức năng giúp ích cho ai?

Chức năng giúp người dùng dễ dàng tìm kiếm homestay phù hợp với khả năng tài chính của mình. Người dùng không cần xem từng homestay rồi tự so sánh giá mà có thể nhập mức giá tối đa mong muốn để lọc danh sách.

3. Kiến thức đã sử dụng

React Native: xây dựng giao diện ứng dụng.

TextInput: nhập ngân sách.

useState: lưu mức ngân sách người dùng nhập vào.

filter(): lọc danh sách homestay theo điều kiện.

FlatList: hiển thị danh sách homestay sau khi lọc.

Xử lý sự kiện onChangeText và onPress.

4. Cách sử dụng thử

Mở ứng dụng và vào màn hình danh sách homestay.

Nhập ngân sách tối đa mỗi đêm, ví dụ 500000 VNĐ.

Danh sách tự động chỉ hiển thị các homestay có giá không vượt quá 500000 VNĐ.

Có thể kết hợp tìm kiếm theo tên hoặc khu vực.

Nhấn Xóa bộ lọc giá để xem lại tất cả homestay.

5. Giải thích cách hoạt động

Ứng dụng sử dụng useState để lưu ngân sách người dùng nhập vào. Khi dữ liệu thay đổi, React Native cập nhật giao diện và áp dụng hàm filter() để kiểm tra giá từng homestay.

Nếu giá homestay nhỏ hơn hoặc bằng ngân sách đã nhập thì homestay được giữ lại trong danh sách. Nếu người dùng chưa nhập ngân sách thì ứng dụng hiển thị tất cả homestay phù hợp với từ khóa tìm kiếm.

Chức năng giúp việc tìm nơi lưu trú thuận tiện hơn và không làm thay đổi các chức năng đã có ở Phần 1.