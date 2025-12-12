"use client";

import * as React from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { vi } from "date-fns/locale";
import { Badge } from "@/components/ui/badge";
import { EmployeeTable } from "@/components/employees/employee-table";
import { EmployeeFormModal } from "@/components/employees/employee-form-modal";
import { EmployeePreviewModal } from "@/components/employees/employee-preview-modal";
import { DeleteConfirmModal } from "@/components/employees/delete-confirm-modal";
import { ThemeToggle } from "@/components/theme-toggle";
import { useToast } from "@/hooks/use-toast";
import type { FilterGroup, SortRule } from "@/lib/validators/employee";

interface Employee {
  id: string;
  fullName: string;
  email: string;
  phone: {
    countryCode: string;
    nationalNumber: string;
  };
  position: string;
  department: string;
  status: "ACTIVE" | "INACTIVE" | "ON_LEAVE";
  avatarUrl: string | null;
  dob: Date;
  gender: "MALE" | "FEMALE" | "OTHER";
  employeeCode: string;
  startDate: Date;
  endDate: Date | null;
  salary: number;
  note: string | null;
  address: {
    address1: string;
    address2?: string;
    city: string;
    state: string;
    postcode: string;
    country: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const STATUS_LABELS: Record<string, { label: string; variant: "default" | "destructive" | "secondary" }> = {
  ACTIVE: { label: "Đang làm", variant: "default" },
  INACTIVE: { label: "Nghỉ việc", variant: "destructive" },
  ON_LEAVE: { label: "Nghỉ phép", variant: "secondary" },
};

const GENDER_LABELS: Record<string, string> = {
  MALE: "Nam",
  FEMALE: "Nữ",
  OTHER: "Khác",
};

export default function EmployeesPage() {
  const { toast } = useToast();
  
  // State
  const [employees, setEmployees] = React.useState<Employee[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);
  const [total, setTotal] = React.useState(0);
  const [search, setSearch] = React.useState("");
  const [filters, setFilters] = React.useState<FilterGroup | null>(null);
  const [sorts, setSorts] = React.useState<SortRule[]>([]);

  // Modals
  const [formModalOpen, setFormModalOpen] = React.useState(false);
  const [previewModalOpen, setPreviewModalOpen] = React.useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = React.useState(false);
  const [currentEmployee, setCurrentEmployee] = React.useState<Employee | null>(null);
  const [deleteIds, setDeleteIds] = React.useState<string[]>([]);
  const [formMode, setFormMode] = React.useState<"create" | "edit">("create");

  // Fetch employees
  const fetchEmployees = React.useCallback(async () => {
    try {
      setLoading(true);
      
      const params = new URLSearchParams({
        page: page.toString(),
        pageSize: pageSize.toString(),
      });

      if (search) params.set("search", search);
      if (filters) params.set("filters", JSON.stringify(filters));
      if (sorts.length > 0) params.set("sorts", JSON.stringify(sorts));

      const response = await fetch(`/api/employees?${params.toString()}`);
      
      if (!response.ok) {
        throw new Error("Lỗi khi tải danh sách nhân viên");
      }

      const data = await response.json();
      setEmployees(data.data);
      setTotal(data.pagination.total);
    } catch (error: any) {
      toast({
        title: "Lỗi",
        description: error.message || "Không thể tải danh sách nhân viên",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [page, pageSize, search, filters, sorts, toast]);

  React.useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  // Handlers
  const handleAdd = () => {
    setCurrentEmployee(null);
    setFormMode("create");
    setFormModalOpen(true);
  };

  const handleEdit = (employee: Employee) => {
    setCurrentEmployee(employee);
    setFormMode("edit");
    setFormModalOpen(true);
  };

  const handleView = (employee: Employee) => {
    setCurrentEmployee(employee);
    setPreviewModalOpen(true);
  };

  const handleDelete = (ids: string[]) => {
    setDeleteIds(ids);
    setDeleteModalOpen(true);
  };

  const handleFormSubmit = async (data: any) => {
    try {
      const url = "/api/employees";
      const method = formMode === "create" ? "POST" : "PUT";
      const employeeId = currentEmployee?.id || (currentEmployee as any)?._id;
      const body = formMode === "edit" ? { ...data, id: employeeId } : data;

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Có lỗi xảy ra");
      }

      toast({
        title: "Thành công",
        description: formMode === "create" 
          ? "Đã thêm nhân viên mới" 
          : "Đã cập nhật thông tin nhân viên",
        variant: "success",
      });

      fetchEmployees();
      setFormModalOpen(false);
    } catch (error: any) {
      toast({
        title: "Lỗi",
        description: error.message,
        variant: "destructive",
      });
      throw error;
    }
  };

  const handleConfirmDelete = async () => {
    try {
      const response = await fetch("/api/employees", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: deleteIds }),
      });

      if (!response.ok) {
        throw new Error("Không thể xóa nhân viên");
      }

      toast({
        title: "Thành công",
        description: `Đã xóa ${deleteIds.length} nhân viên`,
        variant: "success",
      });

      fetchEmployees();
      setDeleteModalOpen(false);
    } catch (error: any) {
      toast({
        title: "Lỗi",
        description: error.message,
        variant: "destructive",
      });
      throw error;
    }
  };

  // Columns definition
  const columns: ColumnDef<Employee>[] = [
    {
      accessorKey: "employeeCode",
      header: "Mã NV",
      size: 120,
    },
    {
      accessorKey: "fullName",
      header: "Họ tên",
      size: 200,
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          {row.original.avatarUrl && (
            <img
              src={row.original.avatarUrl}
              alt={row.original.fullName}
              className="h-8 w-8 rounded-full object-cover"
            />
          )}
          <span className="font-medium">{row.original.fullName}</span>
        </div>
      ),
    },
    {
      accessorKey: "email",
      header: "Email",
      size: 250,
    },
    {
      accessorKey: "phone",
      header: "Số điện thoại",
      size: 150,
      cell: ({ row }) => {
        const phone = row.original.phone;
        return `${phone.countryCode} ${phone.nationalNumber}`;
      },
    },
    {
      accessorKey: "position",
      header: "Chức vụ",
      size: 150,
    },
    {
      accessorKey: "department",
      header: "Phòng ban",
      size: 150,
    },
    {
      accessorKey: "status",
      header: "Trạng thái",
      size: 140,
      cell: ({ row }) => {
        const status = STATUS_LABELS[row.original.status];
        return <Badge variant={status.variant}>{status.label}</Badge>;
      },
    },
    {
      accessorKey: "startDate",
      header: "Ngày bắt đầu",
      size: 130,
      cell: ({ row }) =>
        format(new Date(row.original.startDate), "dd/MM/yyyy", { locale: vi }),
    },
  ];

  const pageCount = Math.ceil(total / pageSize);

  return (
    <div className="container mx-auto py-10 space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold">Quản lý nhân sự</h1>
          <p className="text-muted-foreground">
            Quản lý thông tin nhân sự trong hệ thống
          </p>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            onClick={() => {
              toast({
                title: "Hướng dẫn sử dụng",
                description: (
                  <div className="space-y-2 text-sm">
                    <p><strong>🔍 Tìm kiếm:</strong> Nhập từ khóa để tìm nhân viên theo tên, email, mã NV, chức vụ, phòng ban</p>
                    <p><strong>🎯 Lọc:</strong> Tạo điều kiện lọc phức tạp với nhiều trường và toán tử (bằng, chứa, lớn hơn...)</p>
                    <p><strong>⬆️⬇️ Sắp xếp:</strong> Kéo thả để sắp xếp ưu tiên theo nhiều trường</p>
                    <p><strong>👁️ Cột:</strong> Ẩn/hiện các cột trong bảng</p>
                    <p><strong>🔄 Đặt lại:</strong> Xóa tất cả bộ lọc, sắp xếp và cài đặt</p>
                    <p><strong>➕ Thêm mới:</strong> Tạo nhân viên mới</p>
                    <p><strong>👁️ Xem:</strong> Xem chi tiết nhân viên</p>
                    <p><strong>✏️ Sửa:</strong> Cập nhật thông tin nhân viên</p>
                    <p><strong>🗑️ Xóa:</strong> Xóa một hoặc nhiều nhân viên</p>
                  </div>
                ),
              });
            }}
            className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-gray-400 bg-white text-gray-600 hover:bg-gray-50 hover:border-gray-500 transition-colors"
            title="Hướng dẫn sử dụng"
          >
            <span className="text-lg font-semibold">?</span>
          </button>
        </div>
      </div>

      <EmployeeTable
        columns={columns}
        data={employees}
        pageCount={pageCount}
        page={page}
        pageSize={pageSize}
        total={total}
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
        onSearch={setSearch}
        onFilterChange={setFilters}
        onSortChange={setSorts}
        onRefresh={fetchEmployees}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onView={handleView}
        onDelete={handleDelete}
        loading={loading}
      />

      {/* Modals */}
      <EmployeeFormModal
        open={formModalOpen}
        onOpenChange={setFormModalOpen}
        onSubmit={handleFormSubmit}
        employee={currentEmployee}
        mode={formMode}
      />

      <EmployeePreviewModal
        open={previewModalOpen}
        onOpenChange={setPreviewModalOpen}
        employee={currentEmployee}
      />

      <DeleteConfirmModal
        open={deleteModalOpen}
        onOpenChange={setDeleteModalOpen}
        onConfirm={handleConfirmDelete}
        count={deleteIds.length}
      />
    </div>
  );
}
