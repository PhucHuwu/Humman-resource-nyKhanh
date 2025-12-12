import mongoose from "mongoose";
import Employee from "../lib/models/Employee";
import "dotenv/config";

const MONGODB_URI = process.env.DATABASE_URL || "mongodb://localhost:27017/human_resource";

const sampleEmployees = [
  {
    fullName: "Nguyễn Văn An",
    email: "nguyen.van.an@company.com",
    phone: {
      countryCode: "+84",
      nationalNumber: "901234567",
    },
    position: "Giám đốc Công nghệ",
    department: "Công nghệ",
    status: "ACTIVE" as const,
    avatarUrl: "/images/default-avatar.png",
    dob: new Date("1985-03-15"),
    gender: "MALE" as const,
    employeeCode: "NV001",
    startDate: new Date("2020-01-15"),
    salary: 50000000,
    note: "Giám đốc công nghệ với 15 năm kinh nghiệm",
    address: {
      address1: "123 Đường Lê Lợi",
      address2: "Phường Bến Nghé",
      city: "Quận 1",
      state: "TP. Hồ Chí Minh",
      postcode: "700000",
      country: "VN",
    },
  },
  {
    fullName: "Trần Thị Bình",
    email: "tran.thi.binh@company.com",
    phone: {
      countryCode: "+84",
      nationalNumber: "912345678",
    },
    position: "Trưởng phòng Nhân sự",
    department: "Nhân sự",
    status: "ACTIVE" as const,
    avatarUrl: "/images/default-avatar.png",
    dob: new Date("1988-07-20"),
    gender: "FEMALE" as const,
    employeeCode: "NV002",
    startDate: new Date("2019-03-01"),
    salary: 35000000,
    note: "Chuyên gia về quản lý nhân sự",
    address: {
      address1: "456 Đường Nguyễn Huệ",
      address2: "",
      city: "Quận 1",
      state: "TP. Hồ Chí Minh",
      postcode: "700000",
      country: "VN",
    },
  },
  {
    fullName: "Lê Minh Châu",
    email: "le.minh.chau@company.com",
    phone: {
      countryCode: "+84",
      nationalNumber: "923456789",
    },
    position: "Senior Developer",
    department: "Công nghệ",
    status: "ACTIVE" as const,
    avatarUrl: "/images/default-avatar.png",
    dob: new Date("1992-11-05"),
    gender: "FEMALE" as const,
    employeeCode: "NV003",
    startDate: new Date("2021-06-15"),
    salary: 28000000,
    note: "Chuyên về phát triển Full-stack",
    address: {
      address1: "789 Đường Pasteur",
      address2: "Phường 6",
      city: "Quận 3",
      state: "TP. Hồ Chí Minh",
      postcode: "700000",
      country: "VN",
    },
  },
  {
    fullName: "Phạm Đức Dũng",
    email: "pham.duc.dung@company.com",
    phone: {
      countryCode: "+84",
      nationalNumber: "934567890",
    },
    position: "Marketing Manager",
    department: "Marketing",
    status: "ACTIVE" as const,
    avatarUrl: "/images/default-avatar.png",
    dob: new Date("1990-04-12"),
    gender: "MALE" as const,
    employeeCode: "NV004",
    startDate: new Date("2020-09-01"),
    salary: 32000000,
    note: "10 năm kinh nghiệm trong marketing",
    address: {
      address1: "321 Đường Trần Hưng Đạo",
      address2: "",
      city: "Quận 5",
      state: "TP. Hồ Chí Minh",
      postcode: "700000",
      country: "VN",
    },
  },
  {
    fullName: "Võ Thị Ê",
    email: "vo.thi.e@company.com",
    phone: {
      countryCode: "+84",
      nationalNumber: "945678901",
    },
    position: "Kế toán trưởng",
    department: "Tài chính",
    status: "ACTIVE" as const,
    avatarUrl: "/images/default-avatar.png",
    dob: new Date("1987-08-25"),
    gender: "FEMALE" as const,
    employeeCode: "NV005",
    startDate: new Date("2018-05-20"),
    salary: 38000000,
    note: "Chuyên gia kế toán tài chính",
    address: {
      address1: "654 Đường Hai Bà Trưng",
      address2: "Phường Đa Kao",
      city: "Quận 1",
      state: "TP. Hồ Chí Minh",
      postcode: "700000",
      country: "VN",
    },
  },
  {
    fullName: "Hoàng Văn Phong",
    email: "hoang.van.phong@company.com",
    phone: {
      countryCode: "+84",
      nationalNumber: "956789012",
    },
    position: "Junior Developer",
    department: "Công nghệ",
    status: "ACTIVE" as const,
    avatarUrl: "/images/default-avatar.png",
    dob: new Date("1995-02-14"),
    gender: "MALE" as const,
    employeeCode: "NV006",
    startDate: new Date("2023-01-10"),
    salary: 18000000,
    note: "Tốt nghiệp đại học năm 2022",
    address: {
      address1: "147 Đường Võ Văn Tần",
      address2: "",
      city: "Quận 3",
      state: "TP. Hồ Chí Minh",
      postcode: "700000",
      country: "VN",
    },
  },
  {
    fullName: "Đặng Thị Giang",
    email: "dang.thi.giang@company.com",
    phone: {
      countryCode: "+84",
      nationalNumber: "967890123",
    },
    position: "UX/UI Designer",
    department: "Thiết kế",
    status: "ACTIVE" as const,
    avatarUrl: "/images/default-avatar.png",
    dob: new Date("1993-09-30"),
    gender: "FEMALE" as const,
    employeeCode: "NV007",
    startDate: new Date("2021-11-01"),
    salary: 25000000,
    note: "Chuyên về thiết kế giao diện người dùng",
    address: {
      address1: "258 Đường Lý Tự Trọng",
      address2: "Phường Bến Thành",
      city: "Quận 1",
      state: "TP. Hồ Chí Minh",
      postcode: "700000",
      country: "VN",
    },
  },
  {
    fullName: "Bùi Minh Hải",
    email: "bui.minh.hai@company.com",
    phone: {
      countryCode: "+84",
      nationalNumber: "978901234",
    },
    position: "Sales Manager",
    department: "Kinh doanh",
    status: "ON_LEAVE" as const,
    avatarUrl: "/images/default-avatar.png",
    dob: new Date("1989-12-10"),
    gender: "MALE" as const,
    employeeCode: "NV008",
    startDate: new Date("2019-07-15"),
    salary: 30000000,
    note: "Đang nghỉ phép",
    address: {
      address1: "369 Đường Điện Biên Phủ",
      address2: "",
      city: "Quận Bình Thạnh",
      state: "TP. Hồ Chí Minh",
      postcode: "700000",
      country: "VN",
    },
  },
  {
    fullName: "Ngô Thị Lan",
    email: "ngo.thi.lan@company.com",
    phone: {
      countryCode: "+84",
      nationalNumber: "989012345",
    },
    position: "Content Writer",
    department: "Marketing",
    status: "ACTIVE" as const,
    avatarUrl: "/images/default-avatar.png",
    dob: new Date("1994-06-18"),
    gender: "FEMALE" as const,
    employeeCode: "NV009",
    startDate: new Date("2022-03-01"),
    salary: 20000000,
    note: "Chuyên viết nội dung sáng tạo",
    address: {
      address1: "741 Đường Cách Mạng Tháng 8",
      address2: "Phường 5",
      city: "Quận 3",
      state: "TP. Hồ Chí Minh",
      postcode: "700000",
      country: "VN",
    },
  },
  {
    fullName: "Trương Văn Khải",
    email: "truong.van.khai@company.com",
    phone: {
      countryCode: "+84",
      nationalNumber: "990123456",
    },
    position: "DevOps Engineer",
    department: "Công nghệ",
    status: "INACTIVE" as const,
    avatarUrl: "/images/default-avatar.png",
    dob: new Date("1991-01-22"),
    gender: "MALE" as const,
    employeeCode: "NV010",
    startDate: new Date("2020-02-10"),
    endDate: new Date("2024-11-30"),
    salary: 32000000,
    note: "Đã nghỉ việc",
    address: {
      address1: "852 Đường Nguyễn Trãi",
      address2: "",
      city: "Quận 5",
      state: "TP. Hồ Chí Minh",
      postcode: "700000",
      country: "VN",
    },
  },
  {
    fullName: "Lý Thị Mai",
    email: "ly.thi.mai@company.com",
    phone: {
      countryCode: "+84",
      nationalNumber: "901234568",
    },
    position: "Product Manager",
    department: "Sản phẩm",
    status: "ACTIVE" as const,
    avatarUrl: "/images/default-avatar.png",
    dob: new Date("1986-05-08"),
    gender: "FEMALE" as const,
    employeeCode: "NV011",
    startDate: new Date("2019-08-15"),
    salary: 42000000,
    note: "Quản lý phát triển sản phẩm",
    address: {
      address1: "963 Đường Lê Văn Sỹ",
      address2: "Phường 13",
      city: "Quận Phú Nhuận",
      state: "TP. Hồ Chí Minh",
      postcode: "700000",
      country: "VN",
    },
  },
  {
    fullName: "Đinh Văn Nam",
    email: "dinh.van.nam@company.com",
    phone: {
      countryCode: "+84",
      nationalNumber: "912345679",
    },
    position: "QA Engineer",
    department: "Công nghệ",
    status: "ACTIVE" as const,
    avatarUrl: "/images/default-avatar.png",
    dob: new Date("1993-10-03"),
    gender: "MALE" as const,
    employeeCode: "NV012",
    startDate: new Date("2022-05-20"),
    salary: 22000000,
    note: "Chuyên về kiểm thử tự động",
    address: {
      address1: "159 Đường Hoàng Văn Thụ",
      address2: "",
      city: "Quận Tân Bình",
      state: "TP. Hồ Chí Minh",
      postcode: "700000",
      country: "VN",
    },
  },
  {
    fullName: "Phan Thị Oanh",
    email: "phan.thi.oanh@company.com",
    phone: {
      countryCode: "+84",
      nationalNumber: "923456780",
    },
    position: "HR Specialist",
    department: "Nhân sự",
    status: "ACTIVE" as const,
    avatarUrl: "/images/default-avatar.png",
    dob: new Date("1991-03-27"),
    gender: "FEMALE" as const,
    employeeCode: "NV013",
    startDate: new Date("2021-02-01"),
    salary: 24000000,
    note: "Phụ trách tuyển dụng và đào tạo",
    address: {
      address1: "357 Đường Nguyễn Đình Chiểu",
      address2: "Phường 5",
      city: "Quận 3",
      state: "TP. Hồ Chí Minh",
      postcode: "700000",
      country: "VN",
    },
  },
  {
    fullName: "Huỳnh Văn Phúc",
    email: "huynh.van.phuc@company.com",
    phone: {
      countryCode: "+84",
      nationalNumber: "934567891",
    },
    position: "Business Analyst",
    department: "Sản phẩm",
    status: "ACTIVE" as const,
    avatarUrl: "/images/default-avatar.png",
    dob: new Date("1990-07-16"),
    gender: "MALE" as const,
    employeeCode: "NV014",
    startDate: new Date("2020-10-05"),
    salary: 29000000,
    note: "Phân tích nghiệp vụ và yêu cầu khách hàng",
    address: {
      address1: "753 Đường Xô Viết Nghệ Tĩnh",
      address2: "",
      city: "Quận Bình Thạnh",
      state: "TP. Hồ Chí Minh",
      postcode: "700000",
      country: "VN",
    },
  },
  {
    fullName: "Vũ Thị Quỳnh",
    email: "vu.thi.quynh@company.com",
    phone: {
      countryCode: "+84",
      nationalNumber: "945678902",
    },
    position: "Graphic Designer",
    department: "Thiết kế",
    status: "ACTIVE" as const,
    avatarUrl: "/images/default-avatar.png",
    dob: new Date("1994-11-29"),
    gender: "FEMALE" as const,
    employeeCode: "NV015",
    startDate: new Date("2022-08-15"),
    salary: 21000000,
    note: "Thiết kế đồ họa sáng tạo",
    address: {
      address1: "951 Đường Lý Thường Kiệt",
      address2: "Phường 14",
      city: "Quận 10",
      state: "TP. Hồ Chí Minh",
      postcode: "700000",
      country: "VN",
    },
  },
];

async function main() {
  try {
    console.log("🚀 Bắt đầu setup database...\n");

    // 1. Kết nối MongoDB
    console.log("📡 Đang kết nối MongoDB...");
    await mongoose.connect(MONGODB_URI);
    console.log("✅ Đã kết nối MongoDB thành công!");

    // 2. Tạo collections và indexes (Mongoose tự động tạo)
    console.log("\n📋 Đang tạo schema và indexes...");
    await Employee.init(); // Tạo indexes
    console.log("✅ Schema và indexes đã được tạo!");

    // 3. Xóa dữ liệu cũ
    console.log("\n🗑️  Đang xóa dữ liệu cũ...");
    const deletedCount = await Employee.deleteMany({});
    console.log(`✅ Đã xóa ${deletedCount.deletedCount} nhân viên cũ`);

    // 4. Thêm dữ liệu mẫu
    console.log("\n➕ Đang thêm dữ liệu mẫu...");
    const employees = await Employee.insertMany(sampleEmployees);
    console.log(`✅ Đã tạo ${employees.length} nhân viên mới:`);

    employees.forEach((emp, index) => {
      console.log(`   ${index + 1}. ${emp.fullName} (${emp.employeeCode}) - ${emp.position}`);
    });

    console.log(`\n🎉 Setup database hoàn tất!`);
    console.log(`📊 Tổng số nhân viên: ${employees.length}`);
    console.log(`🔗 Database: ${MONGODB_URI}`);
  } catch (error) {
    console.error("\n❌ Lỗi khi setup database:", error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log("\n👋 Đã ngắt kết nối MongoDB");
  }
}

main();
