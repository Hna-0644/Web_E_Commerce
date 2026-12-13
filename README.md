# NovaStore - E-Commerce Website

Website thương mại điện tử được xây dựng bằng ASP.NET MVC 5 và Entity Framework 6. Hệ thống hỗ trợ mua sắm cho người dùng và quản lý sản phẩm, đơn hàng, thương hiệu, danh mục, khuyến mãi, đánh giá và người dùng cho quản trị viên.

## Công nghệ

- ASP.NET MVC 5
- ASP.NET Web API
- Entity Framework 6 Code First
- SQL Server
- Unity Dependency Injection
- Bootstrap 5
- jQuery
- Cloudinary
- SMTP email

## Cấu trúc dự án

```text
Website_E_Commerce.sln
├── E_Commerce.Web       # MVC/Web API, giao diện, controller và cấu hình
├── E_Commerce.Service   # Nghiệp vụ và tích hợp dịch vụ
├── E_Commerce.Data      # DbContext, repository và truy cập dữ liệu
├── E_Commerce.Model     # Entity model
├── E_Commerce.Dto       # Data transfer object
└── E_Commerce.Common    # Tiện ích dùng chung
```

## Chức năng

### Người dùng
- Đăng ký, đăng nhập và quản lý tài khoản
- Xem danh mục, thương hiệu và sản phẩm
- Tìm kiếm và xem chi tiết sản phẩm
- Quản lý giỏ hàng
- Thêm sản phẩm vào danh sách yêu thích
- Tạo đơn hàng và theo dõi đơn hàng
- Viết và xem đánh giá sản phẩm

### Quản trị viên

- Thống kê tổng quan
- Quản lý người dùng
- Quản lý danh mục và thương hiệu
- Quản lý sản phẩm và biến thể sản phẩm
- Quản lý đơn hàng
- Quản lý mã giảm giá
- Quản lý đánh giá
- Xem báo cáo

## Yêu cầu môi trường

- Windows
- Visual Studio 2022 trở lên với:
  - `.NET desktop development`
  - ASP.NET và phát triển web
  - `.NET Framework 4.8 SDK/Targeting Pack`
- SQL Server hoặc SQL Server Express
- IIS Express

## Cấu hình chạy local

1. Mở `Website_E_Commerce.sln` bằng Visual Studio.

2. Sao chép file cấu hình mẫu:

```powershell
Copy-Item "E_Commerce.Web\Web.config.example" "E_Commerce.Web\Web.config"
```

3. Đảm bảo SQL Server đang chạy trên máy local. File cấu hình mẫu sử dụng:

```xml
<add name="E_CommerceConnection"
     connectionString="Data Source=.;Initial Catalog=E_Commerce;Integrated Security=True;MultipleActiveResultSets=True"
     providerName="System.Data.SqlClient" />
```

4. Cập nhật thông tin Cloudinary và SMTP trong `E_Commerce.Web\Web.config` nếu cần sử dụng các tích hợp này:

```xml
<add key="Cloudinary:CloudName" value="your-cloudinary-cloud-name" />
<add key="Cloudinary:ApiKey" value="your-cloudinary-api-key" />
<add key="Cloudinary:ApiSecret" value="your-cloudinary-api-secret" />
<add key="Email:SenderEmail" value="your-email@gmail.com" />
<add key="Email:SenderPassword" value="your-app-password" />
```

> Không commit `E_Commerce.Web\Web.config` hoặc thông tin tài khoản thực. File này đã được thêm vào `.gitignore`.

## Build và chạy

### Visual Studio

1. Chọn cấu hình `Debug`.
2. Đặt `E_Commerce.Web` làm Startup Project.
3. Nhấn `F5` để chạy bằng IIS Express.

Trang mặc định được cấu hình tại `http://localhost:55218`.

### Visual Studio Code

Workspace đã cấu hình các task build và chạy IIS Express:

```powershell
# Build solution
MSBuild.exe Website_E_Commerce.sln /p:Configuration=Debug /p:Platform="Any CPU"

# Chạy IIS Express
& "C:\Program Files\IIS Express\iisexpress.exe" /path:"$PWD\E_Commerce.Web" /port:55218 /clr:v4.0
```

Nếu máy không có MSBuild hoặc IIS Express tại đường dẫn mặc định trong `.vscode\tasks.json`, hãy cập nhật đường dẫn cho phù hợp với phiên bản Visual Studio hiện tại.

## Entity Framework

Dự án sử dụng Entity Framework 6 Code First. Khởi tạo và cập nhật dữ liệu được quản lý qua các entity trong `E_Commerce.Model` và DbContext trong `E_Commerce.Data`.

Tên kết nối ứng dụng: `E_CommerceConnection`

## Bảo mật

- Không đưa mật khẩu SQL Server, Cloudinary API secret, mật khẩu SMTP hoặc các khóa bí mật vào source control.
- Chỉ commit `E_Commerce.Web\Web.config.example`.
- Thay placeholder bằng thông tin cấu hình local trong `E_Commerce.Web\Web.config`.

## Tài liệu nội bộ

- Kế hoạch cấu hình chạy local: `docs/superpowers/plans/2026-12-09-local-run-config.md`
- Thiết kế cấu hình chạy local: `docs/superpowers/specs/2026-12-09-local-run-config-design.md`
