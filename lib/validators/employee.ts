import { z } from "zod";

// Enums
export const employeeStatusSchema = z.enum(["ACTIVE", "INACTIVE", "ON_LEAVE"]);
export const genderSchema = z.enum(["MALE", "FEMALE", "OTHER"]);

// Phone schema
export const phoneSchema = z.object({
  countryCode: z.string().min(1, "Mã quốc gia là bắt buộc"),
  nationalNumber: z.string().min(1, "Số điện thoại là bắt buộc"),
});

// Address schema
export const addressSchema = z.object({
  address1: z.string().min(1, "Địa chỉ 1 là bắt buộc"),
  address2: z.string().optional(),
  city: z.string().min(1, "Thành phố là bắt buộc"),
  state: z.string().min(1, "Tỉnh/Thành là bắt buộc"),
  postcode: z.string().min(1, "Mã bưu điện là bắt buộc"),
  country: z.string().min(1, "Quốc gia là bắt buộc"),
});

// Employee schema
export const employeeSchema = z.object({
  fullName: z.string().min(2, "Họ tên phải có ít nhất 2 ký tự"),
  email: z.string().email("Email không hợp lệ"),
  phone: phoneSchema,
  position: z.string().min(1, "Chức vụ là bắt buộc"),
  department: z.string().min(1, "Phòng ban là bắt buộc"),
  status: employeeStatusSchema,
  avatarUrl: z.string().optional().nullable(),
  dob: z.coerce.date({
    message: "Ngày sinh là bắt buộc và phải hợp lệ",
  }),
  gender: genderSchema,
  employeeCode: z.string().min(1, "Mã nhân viên là bắt buộc"),
  startDate: z.coerce.date({
    message: "Ngày bắt đầu là bắt buộc và phải hợp lệ",
  }),
  endDate: z.coerce.date({
    message: "Ngày kết thúc không hợp lệ",
  }).optional().nullable(),
  salary: z.number().positive("Lương phải là số dương"),
  note: z.string().optional().nullable(),
  address: addressSchema,
}).refine(
  (data) => {
    if (data.endDate && data.startDate) {
      return data.endDate >= data.startDate;
    }
    return true;
  },
  {
    message: "Ngày kết thúc phải sau ngày bắt đầu",
    path: ["endDate"],
  }
);

export const createEmployeeSchema = employeeSchema;
export const updateEmployeeSchema = employeeSchema.partial().extend({
  id: z.string().min(1, "ID là bắt buộc"),
});

// Filter operators
export const filterOperatorSchema = z.enum([
  "equals",
  "notEquals",
  "contains",
  "notContains",
  "startsWith",
  "endsWith",
  "gt",
  "gte",
  "lt",
  "lte",
  "between",
  "before",
  "after",
  "on",
  "dateBetween",
  "isTrue",
  "isFalse",
  "is",
  "isNot",
]);

// Filter rule
export const filterRuleSchema = z.object({
  field: z.string(),
  operator: filterOperatorSchema,
  value: z.any(),
  value2: z.any().optional(), // For "between" operator
});

// Filter group
export const filterGroupSchema = z.object({
  logic: z.enum(["AND", "OR"]),
  rules: z.array(filterRuleSchema),
});

// Sort rule
export const sortRuleSchema = z.object({
  field: z.string(),
  direction: z.enum(["asc", "desc"]),
});

// Pagination
export const paginationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().positive().max(100).default(10),
});

// Query params
export const employeeQuerySchema = paginationSchema.extend({
  search: z.string().optional(),
  filters: z.string().optional(), // JSON string
  sorts: z.string().optional(), // JSON string
});

// Mass delete
export const massDeleteSchema = z.object({
  ids: z.array(z.string().min(1)).min(1, "Phải chọn ít nhất một nhân viên"),
});

// Mass update
export const massUpdateSchema = z.object({
  ids: z.array(z.string().min(1)).min(1, "Phải chọn ít nhất một nhân viên"),
  data: employeeSchema.partial(),
});

// Types
export type EmployeeStatus = z.infer<typeof employeeStatusSchema>;
export type Gender = z.infer<typeof genderSchema>;
export type Phone = z.infer<typeof phoneSchema>;
export type Address = z.infer<typeof addressSchema>;
export type Employee = z.infer<typeof employeeSchema>;
export type CreateEmployee = z.infer<typeof createEmployeeSchema>;
export type UpdateEmployee = z.infer<typeof updateEmployeeSchema>;
export type FilterOperator = z.infer<typeof filterOperatorSchema>;
export type FilterRule = z.infer<typeof filterRuleSchema>;
export type FilterGroup = z.infer<typeof filterGroupSchema>;
export type SortRule = z.infer<typeof sortRuleSchema>;
export type Pagination = z.infer<typeof paginationSchema>;
export type EmployeeQuery = z.infer<typeof employeeQuerySchema>;
export type MassDelete = z.infer<typeof massDeleteSchema>;
export type MassUpdate = z.infer<typeof massUpdateSchema>;
