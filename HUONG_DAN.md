# Hoài Bích Ký — website và phòng viết
Trang tĩnh, tiếng Việt. Không cần cài WordPress, server, hoặc framework.

## Đưa lên GitHub Pages miễn phí
1. Đăng nhập github.com, tạo một repository Public mới, ví dụ hoai-bich-ky. Không upload bản sao bản thảo JSON, mật khẩu hay token. GitHub Free yêu cầu kho công khai cho Pages.
2. Giải nén gói GitHub Pages. Tải **toàn bộ nội dung bên trong thư mục website** lên thư mục gốc (root) của repository: index.html, admin.html, các file JS/CSS, thư mục assets và .nojekyll. Không tải cả thư mục bao ngoài.
3. Commit changes vào main. Nếu GitHub đề nghị nhánh mới, tạo pull request rồi merge vào main.
4. Settings > Pages > Build and deployment > Source: Deploy from a branch; chọn main và / (root), Save.
5. Chờ GitHub thông báo URL (thường dạng https://TEN-TAI-KHOAN.github.io/hoai-bich-ky/). Chỉ mở đường dẫn công khai khi đã kiểm tra nội dung.
6. Mở admin.html ở cùng địa chỉ (ví dụ https://TEN-TAI-KHOAN.github.io/hoai-bich-ky/admin.html).

## Đăng chương mới không cần sửa code
- Chọn Chương truyện > Thêm. Nhập tiêu đề, tên/số chương, giới thiệu, nội dung.
- Chương mới mặc định là bản nháp. Bấm Lưu nội dung, Xem trước; tích "Đưa nội dung này vào bản xuất bản tiếp theo" nếu sẵn sàng đăng. Chọn Lên trên/Xuống dưới để đổi thứ tự.
- Tương tự với Nhật ký, Mảnh thời gian, Âm nhạc. Ảnh mới được thu nhỏ và lưu trong content.js. Liên kết YouTube phải là HTTPS.
- Chọn Xuất bản cập nhật > Tải content.js để đăng. File này chỉ chứa nội dung đã chọn đăng.
- Vào GitHub > kho hoai-bich-ky > Add file > Upload files ở thư mục gốc, tải content.js mới ghi đè file cũ rồi Commit changes. GitHub Pages tự cập nhật trong vài phút.
- Nếu trang GitHub yêu cầu đăng nhập, đăng nhập trực tiếp trên GitHub. Trang quản trị không bao giờ cần token hoặc mật khẩu.
- Nếu sửa ở nhiều thiết bị, hãy cập nhật từ nội dung website mới nhất. Bản nháp chỉ nằm trong trình duyệt đang dùng, không đồng bộ giữa thiết bị. Tải bản sao JSON thường xuyên; không đăng JSON bản thảo lên kho công khai. Import JSON hoặc content.js đã xuất để tiếp tục chỉnh sửa.
- Nếu file content.js quá lớn do ảnh nhúng, cần chuyển ảnh sang assets (hoặc nhờ trợ lý tối ưu). Không lưu video, audio lớn trong content.js; dùng YouTube.
- Trang quản trị tĩnh không phải hệ thống đăng nhập CMS. Người khác có thể mở giao diện soạn thảo trên Pages, nhưng không có quyền ghi vào repository của mày; các chỉnh sửa trên trình duyệt của họ không ảnh hưởng đến website. Không có mật khẩu/token nhúng vào mã nguồn.
- Bản demo ChatGPT Sites vẫn riêng tư. Bấm lưu/xem trước không sửa bản live của ChatGPT Sites. Để cập nhật bản live này hãy gửi content.js đã xuất cho trợ lý.

Tài liệu: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
