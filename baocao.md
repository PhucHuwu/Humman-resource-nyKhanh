# BÁO CÁO PHÂN TÍCH HỆ THỐNG QUẢN LÝ NHÂN SỰ

## Mục lục

1. [Tổng quan hệ thống](#1-tổng-quan-hệ-thống)
2. [Biểu đồ luồng dữ liệu mức ngữ cảnh (DFD Level 0)](#2-biểu-đồ-luồng-dữ-liệu-mức-ngữ-cảnh-dfd-level-0)
3. [Biểu đồ luồng dữ liệu mức đỉnh (DFD Level 1)](#3-biểu-đồ-luồng-dữ-liệu-mức-đỉnh-dfd-level-1)
4. [Biểu đồ mức dưới đỉnh (DFD Level 2)](#4-biểu-đồ-mức-dưới-đỉnh-dfd-level-2)
5. [Mô hình thực thể liên kết (ERD)](#5-mô-hình-thực-thể-liên-kết-erd)

---

## 1. Tổng quan hệ thống

### 1.1. Mô tả hệ thống

Hệ thống **Quản lý Nhân sự (Human Resource Management System)** là một ứng dụng web được xây dựng bằng **Next.js** với cơ sở dữ liệu **MongoDB**. Hệ thống cho phép quản lý toàn bộ thông tin nhân viên trong tổ chức.

### 1.2. Các chức năng chính

-   **Quản lý thông tin nhân viên**: Thêm, sửa, xóa, xem chi tiết nhân viên
-   **Tìm kiếm nhân viên**: Tìm kiếm theo nhiều tiêu chí
-   **Lọc dữ liệu**: Lọc nhân viên theo các điều kiện phức tạp
-   **Sắp xếp dữ liệu**: Sắp xếp theo nhiều trường
-   **Phân trang**: Hiển thị dữ liệu theo trang

### 1.3. Công nghệ sử dụng

-   **Frontend**: Next.js, React, TypeScript, Tailwind CSS
-   **Backend**: Next.js API Routes
-   **Database**: MongoDB với Mongoose ODM
-   **Validation**: Zod

---

## 2. Biểu đồ luồng dữ liệu mức ngữ cảnh (DFD Level 0)

### 2.1. Mô tả

Biểu đồ mức ngữ cảnh thể hiện cái nhìn tổng quan về hệ thống, các thực thể bên ngoài tương tác với hệ thống và các luồng dữ liệu chính.

### 2.2. Biểu đồ

```plantuml
@startuml DFD_Level_0
!define RECTANGLE class

skinparam backgroundColor #ffffffff
skinparam shadowing false
skinparam defaultFontName Arial
skinparam defaultFontSize 14

title BIỂU ĐỒ LUỒNG DỮ LIỆU MỨC NGỮ CẢNH (DFD Level 0)

' External Entity - Rectangle
rectangle "NGƯỜI QUẢN TRỊ\n(Administrator)" as Admin

' Process - Circle/Ellipse
usecase "0 HỆ THỐNG QUẢN LÝ NHÂN SỰ" as System

' Data Store - Open Rectangle
storage "D1  NHÂN VIÊN" as D1

' Data Flows
Admin -down-> System : Yêu cầu thêm/sửa/\nxóa/xem nhân viên
System -up-> Admin : Thông tin nhân viên\n(danh sách, kết quả)
System <-down-> D1 : Lưu trữ/Truy xuất\ndữ liệu nhân viên

@enduml
```

### 2.3. Giải thích các thành phần

| Thành phần     | Ký hiệu             | Mô tả                                                         |
| -------------- | ------------------- | ------------------------------------------------------------- |
| Thực thể ngoài | Hình chữ nhật       | **Người quản trị** - Người dùng tương tác với hệ thống        |
| Tiến trình     | Hình tròn/oval      | **Hệ thống quản lý nhân sự** - Xử lý các yêu cầu về nhân viên |
| Kho dữ liệu    | Hai đường song song | **D1: Nhân viên** - Lưu trữ thông tin nhân viên               |
| Luồng dữ liệu  | Mũi tên             | Thông tin di chuyển giữa các thành phần                       |

### 2.4. Mô tả các luồng dữ liệu

| STT | Luồng dữ liệu                      | Nguồn → Đích              | Mô tả                                  |
| --- | ---------------------------------- | ------------------------- | -------------------------------------- |
| 1   | Yêu cầu thêm/sửa/xóa/xem nhân viên | Người quản trị → Hệ thống | Các yêu cầu thao tác dữ liệu nhân viên |
| 2   | Thông tin nhân viên                | Hệ thống → Người quản trị | Kết quả xử lý, danh sách nhân viên     |
| 3   | Lưu trữ/Truy xuất dữ liệu          | Hệ thống ↔ D1: Nhân viên  | Thao tác CRUD với kho dữ liệu          |

---

## 3. Biểu đồ luồng dữ liệu mức đỉnh (DFD Level 1)

### 3.1. Mô tả

Biểu đồ mức đỉnh chi tiết hóa tiến trình chính thành các tiến trình con, thể hiện cách hệ thống xử lý các yêu cầu.

### 3.2. Biểu đồ

```plantuml
@startuml DFD_Level_1
!define RECTANGLE class


skinparam shadowing false
skinparam defaultFontName Arial
skinparam defaultFontSize 11

title BIỂU ĐỒ LUỒNG DỮ LIỆU MỨC ĐỈNH (DFD Level 1)

' External Entity
rectangle "NGƯỜI QUẢN TRỊ\n(Administrator)" as Admin

' Processes
usecase "1.0 THÊM\nNHÂN VIÊN" as P1
usecase "2.0 CẬP NHẬT\nTHÔNG TIN\nNHÂN VIÊN" as P2
usecase "3.0 XÓA\nNHÂN VIÊN" as P3
usecase "4.0 TÌM KIẾM\nVÀ LỌC\nNHÂN VIÊN" as P4

' Data Store
storage "D1  NHÂN VIÊN" as D1

' Data Flows from Admin to Processes
Admin -down-> P1 : Yêu cầu thêm NV\n(thông tin NV mới)
Admin -down-> P2 : Yêu cầu cập nhật NV\n(ID + thông tin mới)
Admin -down-> P3 : Yêu cầu xóa NV\n(danh sách ID)
Admin -down-> P4 : Yêu cầu xem/tìm NV\n(tiêu chí tìm kiếm)

' Data Flows from Processes to Data Store
P1 -down-> D1 : Thêm NV mới
P1 <-down- D1 : Kiểm tra trùng lặp

P2 -down-> D1 : Cập nhật thông tin
P2 <-down- D1 : Kiểm tra tồn tại

P3 -down-> D1 : Xóa NV

P4 <-down- D1 : Truy vấn NV\n(danh sách kết quả)

' Data Flows from Processes to Admin
P1 -up-> Admin : Kết quả thêm
P2 -up-> Admin : Kết quả cập nhật
P3 -up-> Admin : Kết quả xóa
P4 -up-> Admin : Danh sách NV

@enduml
```

### 3.3. Mô tả các tiến trình

| Mã  | Tên tiến trình               | Mô tả                                              |
| --- | ---------------------------- | -------------------------------------------------- |
| 1.0 | Thêm nhân viên               | Xử lý yêu cầu thêm nhân viên mới vào hệ thống      |
| 2.0 | Cập nhật thông tin nhân viên | Xử lý yêu cầu cập nhật thông tin nhân viên hiện có |
| 3.0 | Xóa nhân viên                | Xử lý yêu cầu xóa nhân viên khỏi hệ thống          |
| 4.0 | Tìm kiếm và lọc nhân viên    | Xử lý tìm kiếm, lọc, sắp xếp và phân trang         |

### 3.4. Mô tả các luồng dữ liệu chính

| Luồng               | Nguồn          | Đích           | Dữ liệu                                 |
| ------------------- | -------------- | -------------- | --------------------------------------- |
| Yêu cầu thêm NV     | Người quản trị | 1.0            | Thông tin nhân viên mới                 |
| Yêu cầu cập nhật NV | Người quản trị | 2.0            | ID và thông tin cần cập nhật            |
| Yêu cầu xóa NV      | Người quản trị | 3.0            | Danh sách ID nhân viên cần xóa          |
| Yêu cầu xem/tìm NV  | Người quản trị | 4.0            | Tiêu chí tìm kiếm, lọc, sắp xếp         |
| Kết quả thực hiện   | Các tiến trình | Người quản trị | Trạng thái thành công/thất bại, dữ liệu |

---

## 4. Biểu đồ mức dưới đỉnh (DFD Level 2)

### 4.1. Sơ đồ mức dưới đỉnh 1.0 - THÊM NHÂN VIÊN

```plantuml
@startuml DFD_Level2_Process1

skinparam shadowing false
skinparam defaultFontName Arial
skinparam defaultFontSize 10

title SƠ ĐỒ MỨC DƯỚI ĐỈNH 1.0 - THÊM NHÂN VIÊN (DFD Level 2)

' External Entity
rectangle "NGƯỜI QUẢN TRỊ" as Admin

' Processes
usecase "1.1 XÁC THỰC\nDỮ LIỆU\nĐẦU VÀO\n(Zod Schema)" as P11
usecase "1.2 KIỂM TRA\nTRÙNG LẶP\nEMAIL" as P12
usecase "1.3 KIỂM TRA\nTRÙNG LẶP\nMÃ NV" as P13
usecase "1.4 TẠO\nNHÂN VIÊN\nMỚI" as P14
usecase "1.5 THÔNG BÁO\nLỖI" as P15

' Data Store
storage "D1  NHÂN VIÊN" as D1

' Data Flows
Admin -down-> P11 : Thông tin NV mới\n(fullName, email, phone,\nposition, department,\nstatus, dob, gender,\nemployeeCode, startDate,\nsalary, address)

P11 -down-> P12 : Dữ liệu hợp lệ
P11 -right-> P15 : Lỗi validation

P12 <-down-> D1 : Kiểm tra email
P12 -down-> P13 : Email không trùng
P12 -right-> P15 : Email đã tồn tại

P13 <-down-> D1 : Kiểm tra mã NV
P13 -down-> P14 : Mã NV không trùng
P13 -right-> P15 : Mã NV đã tồn tại

P14 -down-> D1 : Lưu NV mới\n(Employee.create())

P14 -up-> Admin : Kết quả thành công
P15 -up-> Admin : Thông báo lỗi

@enduml
```

#### Mô tả các tiến trình con:

| Mã  | Tên tiến trình           | Mô tả                               | Đầu vào             | Đầu ra                  |
| --- | ------------------------ | ----------------------------------- | ------------------- | ----------------------- |
| 1.1 | Xác thực dữ liệu đầu vào | Kiểm tra dữ liệu với Zod Schema     | Thông tin nhân viên | Dữ liệu hợp lệ hoặc lỗi |
| 1.2 | Kiểm tra trùng lặp email | Kiểm tra email đã tồn tại chưa      | Email               | Kết quả kiểm tra        |
| 1.3 | Kiểm tra trùng lặp mã NV | Kiểm tra mã nhân viên đã tồn tại    | employeeCode        | Kết quả kiểm tra        |
| 1.4 | Tạo nhân viên mới        | Lưu nhân viên vào database          | Dữ liệu đã validate | Nhân viên mới           |
| 1.5 | Thông báo lỗi            | Trả về thông báo lỗi cho người dùng | Thông tin lỗi       | Thông báo lỗi           |

---

### 4.2. Sơ đồ mức dưới đỉnh 2.0 - CẬP NHẬT THÔNG TIN NHÂN VIÊN

```plantuml
@startuml DFD_Level2_Process2

skinparam shadowing false
skinparam defaultFontName Arial
skinparam defaultFontSize 10

title SƠ ĐỒ MỨC DƯỚI ĐỈNH 2.0 - CẬP NHẬT THÔNG TIN NHÂN VIÊN (DFD Level 2)

' External Entity
rectangle "NGƯỜI QUẢN TRỊ" as Admin

' Processes
usecase "2.1 XÁC THỰC\nDỮ LIỆU\nCẬP NHẬT\n(updateSchema)" as P21
usecase "2.2 TÌM\nNHÂN VIÊN\nTHEO ID" as P22
usecase "2.3 KIỂM TRA\nTRÙNG EMAIL\n(ngoại trừ NV\nhiện tại)" as P23
usecase "2.4 KIỂM TRA\nTRÙNG MÃ NV\n(ngoại trừ NV\nhiện tại)" as P24
usecase "2.5 CẬP NHẬT\nTHÔNG TIN\n(findByIdAnd\nUpdate)" as P25
usecase "2.6 THÔNG BÁO\nLỖI" as P26

' Data Store
storage "D1  NHÂN VIÊN" as D1

' Data Flows
Admin -down-> P21 : ID + Thông tin cập nhật

P21 -down-> P22 : Dữ liệu hợp lệ
P21 -right-> P26 : Lỗi validation

P22 <-down-> D1 : Tìm NV theo ID
P22 -down-> P23 : NV tồn tại
P22 -right-> P26 : Không tìm thấy NV

P23 <-down-> D1 : Kiểm tra email
P23 -down-> P24 : Email OK

P24 <-down-> D1 : Kiểm tra mã NV
P24 -down-> P25 : Mã NV OK
P24 -right-> P26 : Trùng email/mã NV

P25 -down-> D1 : Cập nhật DB

P25 -up-> Admin : Kết quả cập nhật
P26 -up-> Admin : Thông báo lỗi

@enduml
```

#### Mô tả các tiến trình con:

| Mã  | Tên tiến trình            | Mô tả                                         |
| --- | ------------------------- | --------------------------------------------- |
| 2.1 | Xác thực dữ liệu cập nhật | Kiểm tra ID và dữ liệu cập nhật với Schema    |
| 2.2 | Tìm nhân viên theo ID     | Kiểm tra nhân viên có tồn tại không           |
| 2.3 | Kiểm tra trùng email      | Kiểm tra email mới có trùng với NV khác không |
| 2.4 | Kiểm tra trùng mã NV      | Kiểm tra mã NV mới có trùng với NV khác không |
| 2.5 | Cập nhật thông tin        | Thực hiện cập nhật trong database             |
| 2.6 | Thông báo lỗi             | Trả về thông báo lỗi nếu có                   |

---

### 4.3. Sơ đồ mức dưới đỉnh 3.0 - XÓA NHÂN VIÊN

```plantuml
@startuml DFD_Level2_Process3

skinparam shadowing false
skinparam defaultFontName Arial
skinparam defaultFontSize 10

title SƠ ĐỒ MỨC DƯỚI ĐỈNH 3.0 - XÓA NHÂN VIÊN (DFD Level 2)

' External Entity
rectangle "NGƯỜI QUẢN TRỊ" as Admin

' Processes
usecase "3.1 XÁC THỰC\nDANH SÁCH ID\n(massDelete\nSchema)" as P31
usecase "3.2 HIỂN THỊ\nXÁC NHẬN XÓA\n(Confirm Modal)" as P32
usecase "3.3 THỰC HIỆN\nXÓA HÀNG LOẠT\n(deleteMany)" as P33
usecase "3.4 THÔNG BÁO\nLỖI" as P34

' Data Store
storage "D1  NHÂN VIÊN" as D1

' Data Flows
Admin -down-> P31 : Danh sách ID NV\ncần xóa (ids: string[])

P31 -down-> P32 : Danh sách hợp lệ
P31 -right-> P34 : Danh sách rỗng\nhoặc lỗi

P32 -down-> P33 : Người dùng xác nhận

P33 -down-> D1 : Xóa NV theo IDs\n(deleteMany)

P33 -up-> Admin : Số lượng đã xóa\n+ Kết quả
P34 -up-> Admin : Thông báo lỗi

@enduml
```

#### Mô tả các tiến trình con:

| Mã  | Tên tiến trình          | Mô tả                                       |
| --- | ----------------------- | ------------------------------------------- |
| 3.1 | Xác thực danh sách ID   | Kiểm tra danh sách ID với massDeleteSchema  |
| 3.2 | Hiển thị xác nhận xóa   | Hiển thị modal xác nhận trước khi xóa       |
| 3.3 | Thực hiện xóa hàng loạt | Xóa nhiều nhân viên cùng lúc với deleteMany |
| 3.4 | Thông báo lỗi           | Trả về thông báo lỗi nếu có                 |

---

### 4.4. Sơ đồ mức dưới đỉnh 4.0 - TÌM KIẾM VÀ LỌC NHÂN VIÊN

```plantuml
@startuml DFD_Level2_Process4

skinparam shadowing false
skinparam defaultFontName Arial
skinparam defaultFontSize 10

title SƠ ĐỒ MỨC DƯỚI ĐỈNH 4.0 - TÌM KIẾM VÀ LỌC NHÂN VIÊN (DFD Level 2)

' External Entity
rectangle "NGƯỜI QUẢN TRỊ" as Admin

' Processes
usecase "4.1 XỬ LÝ\nTÌM KIẾM\n(fullName, email,\nemployeeCode,\nposition, department)" as P41
usecase "4.2 XỬ LÝ\nLỌC DỮ LIỆU\n(AND/OR logic\nvới nhiều rules)" as P42
usecase "4.3 XỬ LÝ\nSẮP XẾP\n(field +\nasc/desc)" as P43
usecase "4.4 TẠO TRUY VẤN\nMONGODB\n(buildMongoose\nFilter)" as P44
usecase "4.5 XỬ LÝ\nPHÂN TRANG\n(page, pageSize,\nskip, limit)" as P45
usecase "4.6 ĐỊNH DẠNG\nKẾT QUẢ\n(Map _id to id,\npagination info)" as P46

' Data Store
storage "D1  NHÂN VIÊN" as D1

' Data Flows from Admin
Admin -down-> P41 : Từ khóa tìm kiếm\n(search)
Admin -down-> P42 : Điều kiện lọc\n(filters)
Admin -down-> P43 : Tiêu chí sắp xếp\n(sorts)

' Internal flows
P41 -down-> P44
P42 -down-> P44
P43 -down-> P44

P44 -down-> D1 : MongoDB Query
D1 -down-> P45 : Kết quả truy vấn

P45 -down-> P46 : Dữ liệu đã phân trang

P46 -up-> Admin : Danh sách NV\n+ Thông tin phân trang

@enduml
```

#### Mô tả các tiến trình con:

| Mã  | Tên tiến trình       | Mô tả                                                                          |
| --- | -------------------- | ------------------------------------------------------------------------------ |
| 4.1 | Xử lý tìm kiếm       | Tìm kiếm trong các trường: fullName, email, employeeCode, position, department |
| 4.2 | Xử lý lọc dữ liệu    | Áp dụng các điều kiện lọc với logic AND/OR và nhiều operators                  |
| 4.3 | Xử lý sắp xếp        | Sắp xếp theo nhiều trường với hướng tăng/giảm dần                              |
| 4.4 | Tạo truy vấn MongoDB | Chuyển đổi điều kiện thành MongoDB query                                       |
| 4.5 | Xử lý phân trang     | Tính toán skip, limit dựa trên page và pageSize                                |
| 4.6 | Định dạng kết quả    | Chuẩn hóa dữ liệu và thêm thông tin phân trang                                 |

#### Chi tiết các toán tử lọc hỗ trợ:

| Loại trường | Toán tử                                | Mô tả                |
| ----------- | -------------------------------------- | -------------------- |
| String      | contains, equals, startsWith, endsWith | Tìm kiếm chuỗi       |
| Number      | gt, gte, lt, lte, between              | So sánh số           |
| Date        | before, after, on, dateBetween         | So sánh ngày         |
| Enum        | is, isNot                              | So sánh giá trị enum |
| Boolean     | isTrue, isFalse                        | Kiểm tra boolean     |

---

## 5. Mô hình thực thể liên kết (ERD)

### 5.1. Mô tả tổng quan

Dựa trên phân tích codebase, hệ thống hiện tại sử dụng MongoDB với một entity chính là **NHÂN VIÊN (Employee)**. Tuy nhiên, để chuẩn hóa theo mô hình quan hệ, các thuộc tính phức hợp (Phone, Address) được tách thành các thực thể riêng biệt.

### 5.2. Mô hình ERD (MongoDB - Embedded Documents)

```plantuml
@startuml ERD_MongoDB

skinparam shadowing false
skinparam linetype ortho
skinparam defaultFontName Arial
skinparam defaultFontSize 11

title MÔ HÌNH THỰC THỂ LIÊN KẾT (ERD)\nHệ thống Quản lý Nhân sự - MongoDB

!define PRIMARY_KEY(x) <b><color:#b8860b><&key></color> x</b>
!define UNIQUE_KEY(x) <color:#aaa><&link-intact></color> x
!define NULLABLE(x) <color:#888>x</color>

entity "NHÂN VIÊN\n(Employee)" as Employee {
  PRIMARY_KEY(_id) : ObjectId
  --
  UNIQUE_KEY(employeeCode) : String
  fullName : String
  UNIQUE_KEY(email) : String
  position : String
  department : String
  status : Enum <<ACTIVE|INACTIVE|ON_LEAVE>>
  NULLABLE(avatarUrl) : String
  dob : Date
  gender : Enum <<MALE|FEMALE|OTHER>>
  startDate : Date
  NULLABLE(endDate) : Date
  salary : Number
  NULLABLE(note) : String
  createdAt : Date <<auto>>
  updatedAt : Date <<auto>>
  --
  <b>phone</b> : Object <<embedded>>
  <b>address</b> : Object <<embedded>>
}

entity "ĐIỆN THOẠI\n(Phone)\n<<Embedded Document>>" as Phone {
  countryCode : String
  nationalNumber : String
}

entity "ĐỊA CHỈ\n(Address)\n<<Embedded Document>>" as Address {
  address1 : String
  NULLABLE(address2) : String
  city : String
  state : String
  postcode : String
  country : String
}

Employee ||--|| Phone : "có\n(1:1)"
Employee ||--|| Address : "có\n(1:1)"

note bottom of Employee
  <b>Indexes:</b>
  • fullName (search)
  • department (filter)
  • status (filter)
  • startDate (filter)

  <b>Unique Constraints:</b>
  • email
  • employeeCode
end note

@enduml
```

### 5.3. Mô hình ERD dạng quan hệ (Chuẩn hóa)

Nếu chuẩn hóa theo mô hình quan hệ truyền thống với các bảng riêng biệt:

```plantuml
@startuml ERD_Normalized

skinparam shadowing false
skinparam linetype ortho
skinparam defaultFontName Arial
skinparam defaultFontSize 10

title MÔ HÌNH ERD CHUẨN HÓA (Normalized ERD)\nQuan hệ truyền thống với khóa ngoại

!define PRIMARY_KEY(x) <b><color:#b8860b><&key></color> x</b>
!define FOREIGN_KEY(x) <color:#aaa><&link-intact></color> x
!define UNIQUE_KEY(x) <u>x</u>
!define NULLABLE(x) <color:#888>x</color>

entity "NHÂN VIÊN\n(Employee)" as Employee {
  PRIMARY_KEY(employee_id) : ObjectId
  --
  UNIQUE_KEY(employee_code) : VARCHAR(50)
  full_name : VARCHAR(255)
  UNIQUE_KEY(email) : VARCHAR(255)
  position : VARCHAR(100)
  department : VARCHAR(100)
  status : ENUM
  NULLABLE(avatar_url) : VARCHAR(500)
  dob : DATE
  gender : ENUM
  start_date : DATE
  NULLABLE(end_date) : DATE
  salary : DECIMAL
  NULLABLE(note) : TEXT
  --
  FOREIGN_KEY(phone_id) : ObjectId <<FK>>
  FOREIGN_KEY(address_id) : ObjectId <<FK>>
  --
  created_at : TIMESTAMP
  updated_at : TIMESTAMP
}

entity "ĐIỆN THOẠI\n(Phone)" as Phone {
  PRIMARY_KEY(phone_id) : ObjectId
  --
  country_code : VARCHAR(10)
  national_number : VARCHAR(20)
}

entity "ĐỊA CHỈ\n(Address)" as Address {
  PRIMARY_KEY(address_id) : ObjectId
  --
  address1 : VARCHAR(255)
  NULLABLE(address2) : VARCHAR(255)
  city : VARCHAR(100)
  state : VARCHAR(100)
  postcode : VARCHAR(20)
  country : VARCHAR(10)
}

Employee ||--|| Phone : "phone_id\nTham chiếu"
Employee ||--|| Address : "address_id\nTham chiếu"

note right of Employee
  <b>Khóa ngoại:</b>
  • phone_id → Phone.phone_id
  • address_id → Address.address_id

  <b>Lưu ý:</b>
  Các khóa ngoại cùng tên
  với khóa chính tham chiếu
end note

@enduml
```

### 5.4. Bảng thuộc tính chi tiết

#### 5.4.1. Thực thể NHÂN VIÊN (Employee)

| STT | Thuộc tính   | Kiểu dữ liệu | Ràng buộc                   | Mô tả                              |
| --- | ------------ | ------------ | --------------------------- | ---------------------------------- |
| 1   | \_id         | ObjectId     | PK, NOT NULL                | Khóa chính tự động tạo bởi MongoDB |
| 2   | employeeCode | String       | UK, NOT NULL                | Mã nhân viên duy nhất              |
| 3   | fullName     | String       | NOT NULL, MIN(2)            | Họ và tên đầy đủ                   |
| 4   | email        | String       | UK, NOT NULL, EMAIL         | Địa chỉ email duy nhất             |
| 5   | position     | String       | NOT NULL                    | Chức vụ công việc                  |
| 6   | department   | String       | NOT NULL, INDEX             | Phòng ban                          |
| 7   | status       | Enum         | NOT NULL, DEFAULT('ACTIVE') | Trạng thái làm việc                |
| 8   | avatarUrl    | String       | NULLABLE                    | URL ảnh đại diện                   |
| 9   | dob          | Date         | NOT NULL                    | Ngày tháng năm sinh                |
| 10  | gender       | Enum         | NOT NULL                    | Giới tính                          |
| 11  | startDate    | Date         | NOT NULL, INDEX             | Ngày bắt đầu làm việc              |
| 12  | endDate      | Date         | NULLABLE                    | Ngày nghỉ việc                     |
| 13  | salary       | Number       | NOT NULL, POSITIVE          | Mức lương                          |
| 14  | note         | String       | NULLABLE                    | Ghi chú thêm                       |
| 15  | phone        | Object       | NOT NULL                    | Thông tin điện thoại (embedded)    |
| 16  | address      | Object       | NOT NULL                    | Thông tin địa chỉ (embedded)       |
| 17  | createdAt    | Date         | AUTO                        | Thời gian tạo bản ghi              |
| 18  | updatedAt    | Date         | AUTO                        | Thời gian cập nhật cuối            |

#### 5.4.2. Thuộc tính phức hợp ĐIỆN THOẠI (Phone)

| STT | Thuộc tính     | Kiểu dữ liệu | Ràng buộc | Mô tả                 |
| --- | -------------- | ------------ | --------- | --------------------- |
| 1   | countryCode    | String       | NOT NULL  | Mã quốc gia (VD: +84) |
| 2   | nationalNumber | String       | NOT NULL  | Số điện thoại nội địa |

#### 5.4.3. Thuộc tính phức hợp ĐỊA CHỈ (Address)

| STT | Thuộc tính | Kiểu dữ liệu | Ràng buộc | Mô tả                     |
| --- | ---------- | ------------ | --------- | ------------------------- |
| 1   | address1   | String       | NOT NULL  | Địa chỉ dòng 1            |
| 2   | address2   | String       | NULLABLE  | Địa chỉ dòng 2 (tùy chọn) |
| 3   | city       | String       | NOT NULL  | Thành phố/Quận            |
| 4   | state      | String       | NOT NULL  | Tỉnh/Thành phố            |
| 5   | postcode   | String       | NOT NULL  | Mã bưu điện               |
| 6   | country    | String       | NOT NULL  | Mã quốc gia (VD: VN)      |

### 5.5. Các ràng buộc và Index

```plantuml
@startuml Constraints_and_Indexes

skinparam shadowing false
skinparam defaultFontName Arial
skinparam defaultFontSize 11

title RÀNG BUỘC VÀ INDEX - Hệ thống Quản lý Nhân sự

package "UNIQUE CONSTRAINTS (Ràng buộc duy nhất)" {
  card "email" as UC1 #White
  card "employeeCode" as UC2 #White
  note bottom of UC1 : Mỗi nhân viên có email duy nhất
  note bottom of UC2 : Mỗi nhân viên có mã nhân viên duy nhất
}

package "INDEXES (Chỉ mục)" {
  card "fullName" as IDX1 #White
  card "department" as IDX2 #White
  card "status" as IDX3 #White
  card "startDate" as IDX4 #White
  note bottom of IDX1 : Index cho tìm kiếm theo tên
  note bottom of IDX2 : Index cho lọc theo phòng ban
  note bottom of IDX3 : Index cho lọc theo trạng thái
  note bottom of IDX4 : Index cho lọc theo ngày bắt đầu
}

package "VALIDATION RULES (Quy tắc xác thực)" {
  card "fullName: MIN(2)" as VR1 #White
  card "email: EMAIL format" as VR2 #White
  card "salary: POSITIVE" as VR3 #White
  card "endDate >= startDate" as VR4 #White
  card "status: ENUM" as VR5 #White
  card "gender: ENUM" as VR6 #White
}

@enduml
```

---

## Tổng kết

Báo cáo này đã trình bày đầy đủ **4 loại biểu đồ** theo yêu cầu:

1. **Biểu đồ luồng dữ liệu mức ngữ cảnh (DFD Level 0)**: Thể hiện cái nhìn tổng quan về hệ thống với một thực thể ngoài (Người quản trị), một tiến trình chính (Hệ thống quản lý nhân sự) và một kho dữ liệu (Nhân viên).

2. **Biểu đồ luồng dữ liệu mức đỉnh (DFD Level 1)**: Chi tiết hóa thành 4 tiến trình chính:

    - 1.0 Thêm nhân viên
    - 2.0 Cập nhật thông tin nhân viên
    - 3.0 Xóa nhân viên
    - 4.0 Tìm kiếm và lọc nhân viên

3. **Biểu đồ mức dưới đỉnh (DFD Level 2)**: Mỗi chức năng chính được phân tích chi tiết:

    - 1.0 Thêm nhân viên: 5 tiến trình con (1.1 - 1.5)
    - 2.0 Cập nhật: 6 tiến trình con (2.1 - 2.6)
    - 3.0 Xóa: 4 tiến trình con (3.1 - 3.4)
    - 4.0 Tìm kiếm: 6 tiến trình con (4.1 - 4.6)

4. **Mô hình thực thể liên kết (ERD)**: Thể hiện thực thể NHÂN VIÊN với các thuộc tính và quan hệ với các thuộc tính phức hợp (Phone, Address). Các khóa ngoại (phone_id, address_id) đều cùng tên với khóa chính mà nó tham chiếu.

---

_Báo cáo được tạo dựa trên phân tích mã nguồn hệ thống Quản lý Nhân sự_
_Ngày: 09/12/2024_
