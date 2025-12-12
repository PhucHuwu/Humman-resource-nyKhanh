import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Employee from "@/lib/models/Employee";
import {
  employeeQuerySchema,
  createEmployeeSchema,
  updateEmployeeSchema,
  massDeleteSchema,
} from "@/lib/validators/employee";
import type { FilterGroup, SortRule } from "@/lib/validators/employee";
import { ZodError } from "zod";

// Helper function to build Mongoose filter from FilterGroup
function buildMongooseFilter(filterGroup: FilterGroup): Record<string, unknown> {
  const conditions = filterGroup.rules.map((rule) => {
    const field = rule.field;
    const operator = rule.operator;
    const value = rule.value;

    switch (operator) {
      case "contains":
        return { [field]: { $regex: value, $options: "i" } };
      case "equals":
        return { [field]: value };
      case "startsWith":
        return { [field]: { $regex: `^${value}`, $options: "i" } };
      case "endsWith":
        return { [field]: { $regex: `${value}$`, $options: "i" } };
      case "gt":
        return { [field]: { $gt: Number(value) } };
      case "gte":
        return { [field]: { $gte: Number(value) } };
      case "lt":
        return { [field]: { $lt: Number(value) } };
      case "lte":
        return { [field]: { $lte: Number(value) } };
      case "between":
        const [min, max] = value.split(",").map(Number);
        return { [field]: { $gte: min, $lte: max } };
      case "before":
        return { [field]: { $lt: new Date(value) } };
      case "after":
        return { [field]: { $gt: new Date(value) } };
      case "on":
        const startOfDay = new Date(value);
        startOfDay.setHours(0, 0, 0, 0);
        const endOfDay = new Date(value);
        endOfDay.setHours(23, 59, 59, 999);
        return { [field]: { $gte: startOfDay, $lte: endOfDay } };
      case "dateBetween":
        const [startDate, endDate] = value.split(",");
        return { [field]: { $gte: new Date(startDate), $lte: new Date(endDate) } };
      case "is":
        return { [field]: value };
      case "isNot":
        return { [field]: { $ne: value } };
      case "isTrue":
        return { [field]: true };
      case "isFalse":
        return { [field]: false };
      default:
        return {};
    }
  });

  return filterGroup.logic === "AND"
    ? { $and: conditions }
    : { $or: conditions };
}

// GET - List employees with pagination, filtering, sorting
export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const searchParams = request.nextUrl.searchParams;
    const query = employeeQuerySchema.parse({
      page: searchParams.get("page") || "1",
      pageSize: searchParams.get("pageSize") || "10",
      search: searchParams.get("search") || undefined,
      filters: searchParams.get("filters") || undefined,
      sorts: searchParams.get("sorts") || undefined,
    });

    const { page, pageSize, search, filters, sorts } = query;
    const skip = (page - 1) * pageSize;

    // Build filter
    const filter: Record<string, unknown> = {};

    // Add search
    if (search) {
      filter.$or = [
        { fullName: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { employeeCode: { $regex: search, $options: "i" } },
        { position: { $regex: search, $options: "i" } },
        { department: { $regex: search, $options: "i" } },
      ];
    }

    // Add filters
    if (filters) {
      const filterGroup: FilterGroup = JSON.parse(filters);
      const filterConditions = buildMongooseFilter(filterGroup);
      Object.assign(filter, filterConditions);
    }

    // Build sort
    const sort: Record<string, 1 | -1> = {};
    if (sorts) {
      const sortRules: SortRule[] = JSON.parse(sorts);
      sortRules.forEach((rule) => {
        sort[rule.field] = rule.direction === "asc" ? 1 : -1;
      });
    } else {
      sort.createdAt = -1;
    }

    // Execute queries
    const [employees, total] = await Promise.all([
      Employee.find(filter).sort(sort).skip(skip).limit(pageSize).lean(),
      Employee.countDocuments(filter),
    ]);

    // Map _id to id for client
    const mappedEmployees = employees.map((emp) => ({
      ...emp,
      id: (emp._id as { toString: () => string }).toString(),
    }));

    return NextResponse.json({
      data: mappedEmployees,
      pagination: {
        page,
        pageSize,
        total,
        totalPages: Math.ceil(total / pageSize),
      },
    });
  } catch (error) {
    console.error("GET /api/employees error:", error);
    return NextResponse.json(
      { error: "Lỗi khi lấy danh sách nhân viên" },
      { status: 500 }
    );
  }
}

// POST - Create employee
export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();
    const data = createEmployeeSchema.parse(body);

    // Check if email already exists
    const existingEmail = await Employee.findOne({ email: data.email });
    if (existingEmail) {
      return NextResponse.json({ error: "Email đã tồn tại" }, { status: 400 });
    }

    // Check if employee code already exists
    const existingCode = await Employee.findOne({
      employeeCode: data.employeeCode,
    });
    if (existingCode) {
      return NextResponse.json(
        { error: "Mã nhân viên đã tồn tại" },
        { status: 400 }
      );
    }

    const employee = await Employee.create(data);

    return NextResponse.json(employee, { status: 201 });
  } catch (error) {
    console.error("POST /api/employees error:", error);

    if (error instanceof ZodError) {
      return NextResponse.json(
        { error: "Dữ liệu không hợp lệ", details: error.issues },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "Lỗi khi tạo nhân viên" },
      { status: 500 }
    );
  }
}

// PUT - Update employee
export async function PUT(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();
    const data = updateEmployeeSchema.parse(body);

    if (!data.id) {
      return NextResponse.json(
        { error: "ID nhân viên là bắt buộc" },
        { status: 400 }
      );
    }

    // Check if employee exists
    const existingEmployee = await Employee.findById(data.id);
    if (!existingEmployee) {
      return NextResponse.json(
        { error: "Không tìm thấy nhân viên" },
        { status: 404 }
      );
    }

    // Check email uniqueness (excluding current employee)
    if (data.email && data.email !== existingEmployee.email) {
      const emailExists = await Employee.findOne({
        email: data.email,
        _id: { $ne: data.id },
      });
      if (emailExists) {
        return NextResponse.json(
          { error: "Email đã tồn tại" },
          { status: 400 }
        );
      }
    }

    // Check employee code uniqueness (excluding current employee)
    if (data.employeeCode && data.employeeCode !== existingEmployee.employeeCode) {
      const codeExists = await Employee.findOne({
        employeeCode: data.employeeCode,
        _id: { $ne: data.id },
      });
      if (codeExists) {
        return NextResponse.json(
          { error: "Mã nhân viên đã tồn tại" },
          { status: 400 }
        );
      }
    }

    // Update employee
    const { id, ...updateData } = data;
    const updatedEmployee = await Employee.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    return NextResponse.json(updatedEmployee);
  } catch (error) {
    console.error("PUT /api/employees error:", error);

    if (error instanceof ZodError) {
      return NextResponse.json(
        { error: "Dữ liệu không hợp lệ", details: error.issues },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "Lỗi khi cập nhật nhân viên" },
      { status: 500 }
    );
  }
}

// DELETE - Delete employees (single or mass delete)
export async function DELETE(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();
    const data = massDeleteSchema.parse(body);

    if (!data.ids || data.ids.length === 0) {
      return NextResponse.json(
        { error: "Danh sách ID không được rỗng" },
        { status: 400 }
      );
    }

    const result = await Employee.deleteMany({ _id: { $in: data.ids } });

    return NextResponse.json({
      message: `Đã xóa ${result.deletedCount} nhân viên`,
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    console.error("DELETE /api/employees error:", error);

    if (error instanceof ZodError) {
      return NextResponse.json(
        { error: "Dữ liệu không hợp lệ", details: error.issues },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "Lỗi khi xóa nhân viên" },
      { status: 500 }
    );
  }
}
