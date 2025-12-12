"use client";

import * as React from "react";
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  flexRender,
  type ColumnDef,
  type ColumnResizeMode,
  type VisibilityState,
  type RowSelectionState,
} from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Filter,
  ArrowUpDown,
  Columns3,
  RotateCcw,
  Plus,
  Trash2,
  Edit,
  Eye,
  Search,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { vi } from "date-fns/locale";
import { Badge } from "@/components/ui/badge";
import { FilterModal } from "./filter-modal";
import { SortModal } from "./sort-modal";
import type { FilterGroup, SortRule } from "@/lib/validators/employee";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  pageCount: number;
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
  onSearch: (search: string) => void;
  onFilterChange: (filters: FilterGroup | null) => void;
  onSortChange: (sorts: SortRule[]) => void;
  onRefresh: () => void;
  onAdd: () => void;
  onEdit: (row: TData) => void;
  onView: (row: TData) => void;
  onDelete: (ids: string[]) => void;
  loading?: boolean;
}

const STATUS_LABELS: Record<string, { label: string; variant: "default" | "destructive" | "secondary" }> = {
  ACTIVE: { label: "Đang làm", variant: "default" },
  INACTIVE: { label: "Nghỉ việc", variant: "destructive" },
  ON_LEAVE: { label: "Nghỉ phép", variant: "secondary" },
};

export function EmployeeTable<TData extends { id: string }, TValue>({
  columns: baseColumns,
  data,
  pageCount,
  page,
  pageSize,
  total,
  onPageChange,
  onPageSizeChange,
  onSearch,
  onFilterChange,
  onSortChange,
  onRefresh,
  onAdd,
  onEdit,
  onView,
  onDelete,
  loading,
}: DataTableProps<TData, TValue>) {
  const [columnResizeMode] = React.useState<ColumnResizeMode>("onChange");
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>(
    () => {
      if (typeof window !== "undefined") {
        const saved = localStorage.getItem("employee-column-visibility");
        return saved ? JSON.parse(saved) : {};
      }
      return {};
    }
  );
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});
  const [searchValue, setSearchValue] = React.useState("");
  const [filterModalOpen, setFilterModalOpen] = React.useState(false);
  const [sortModalOpen, setSortModalOpen] = React.useState(false);
  const [currentFilters, setCurrentFilters] = React.useState<FilterGroup | null>(null);
  const [currentSorts, setCurrentSorts] = React.useState<SortRule[]>([]);

  // Save column visibility to localStorage
  React.useEffect(() => {
    localStorage.setItem(
      "employee-column-visibility",
      JSON.stringify(columnVisibility)
    );
  }, [columnVisibility]);

  // Selection column
  const selectionColumn: ColumnDef<TData> = {
    id: "select",
    size: 50,
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Chọn tất cả"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Chọn hàng"
      />
    ),
    enableSorting: false,
    enableHiding: false,
    enableResizing: false,
  };

  // Actions column
  const actionsColumn: ColumnDef<TData> = {
    id: "actions",
    size: 120,
    header: "Thao tác",
    cell: ({ row }) => (
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={() => onView(row.original)}
        >
          <Eye className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={() => onEdit(row.original)}
        >
          <Edit className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={() => onDelete([row.original.id])}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    ),
    enableSorting: false,
    enableHiding: false,
    enableResizing: false,
  };

  const columns = [selectionColumn, ...baseColumns, actionsColumn];

  const table = useReactTable({
    data,
    columns,
    state: {
      columnVisibility,
      rowSelection,
    },
    enableRowSelection: true,
    onRowSelectionChange: setRowSelection,
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(),
    columnResizeMode,
    manualPagination: true,
    pageCount,
  });

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchValue);
  };

  const handleFilterApply = (filters: FilterGroup) => {
    setCurrentFilters(filters);
    onFilterChange(filters);
  };

  const handleSortApply = (sorts: SortRule[]) => {
    setCurrentSorts(sorts);
    onSortChange(sorts);
  };

  const handleReset = () => {
    setSearchValue("");
    setCurrentFilters(null);
    setCurrentSorts([]);
    setColumnVisibility({});
    setRowSelection({});
    onSearch("");
    onFilterChange(null);
    onSortChange([]);
  };

  const handleDeleteSelected = () => {
    const selectedIds = table
      .getSelectedRowModel()
      .rows.map((row) => row.original.id);
    if (selectedIds.length > 0) {
      onDelete(selectedIds);
      setRowSelection({});
    }
  };

  const selectedCount = table.getSelectedRowModel().rows.length;

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 flex-1">
          <form onSubmit={handleSearchSubmit} className="flex-1 max-w-sm">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Tìm kiếm nhân viên..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="pl-9"
              />
            </div>
          </form>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setFilterModalOpen(true)}
          >
            <Filter className="h-4 w-4 mr-2" />
            Lọc
            {currentFilters && currentFilters.rules.length > 0 && (
              <Badge className="ml-2" variant="secondary">
                {currentFilters.rules.length}
              </Badge>
            )}
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setSortModalOpen(true)}
          >
            <ArrowUpDown className="h-4 w-4 mr-2" />
            Sắp xếp
            {currentSorts.length > 0 && (
              <Badge className="ml-2" variant="secondary">
                {currentSorts.length}
              </Badge>
            )}
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <Columns3 className="h-4 w-4 mr-2" />
                Cột
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[200px]">
              {table
                .getAllColumns()
                .filter((column) => column.getCanHide())
                .map((column) => {
                  const columnLabels: Record<string, string> = {
                    employeeCode: "Mã NV",
                    fullName: "Họ tên",
                    email: "Email",
                    phone: "Số điện thoại",
                    position: "Chức vụ",
                    department: "Phòng ban",
                    status: "Trạng thái",
                    startDate: "Ngày bắt đầu",
                    dob: "Ngày sinh",
                    gender: "Giới tính",
                    salary: "Lương",
                  };
                  
                  return (
                    <DropdownMenuCheckboxItem
                      key={column.id}
                      className="capitalize"
                      checked={column.getIsVisible()}
                      onCheckedChange={(value) =>
                        column.toggleVisibility(!!value)
                      }
                    >
                      {columnLabels[column.id] || column.id}
                    </DropdownMenuCheckboxItem>
                  );
                })}
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="outline" size="sm" onClick={handleReset}>
            <RotateCcw className="h-4 w-4 mr-2" />
            Đặt lại
          </Button>
        </div>

        <div className="flex items-center gap-2">
          {selectedCount > 0 && (
            <Button
              variant="destructive"
              size="sm"
              onClick={handleDeleteSelected}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Xóa ({selectedCount})
            </Button>
          )}
          <Button size="sm" onClick={onAdd}>
            <Plus className="h-4 w-4 mr-2" />
            Thêm mới
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    style={{ width: header.getSize() }}
                    className="relative"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                    {header.column.getCanResize() && (
                      <div
                        onMouseDown={header.getResizeHandler()}
                        onTouchStart={header.getResizeHandler()}
                        className={cn(
                          "absolute right-0 top-0 h-full w-1 cursor-col-resize select-none touch-none bg-border opacity-0 hover:opacity-100",
                          header.column.getIsResizing() && "opacity-100 bg-primary"
                        )}
                      />
                    )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  Đang tải...
                </TableCell>
              </TableRow>
            ) : table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  Không có dữ liệu
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <p className="text-sm text-muted-foreground">
            Hiển thị {data.length > 0 ? (page - 1) * pageSize + 1 : 0} đến{" "}
            {Math.min(page * pageSize, total)} trong tổng số {total} nhân viên
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(1)}
            disabled={page === 1}
          >
            <ChevronsLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(page - 1)}
            disabled={page === 1}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm">
            Trang {page} / {pageCount}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(page + 1)}
            disabled={page >= pageCount}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(pageCount)}
            disabled={page >= pageCount}
          >
            <ChevronsRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Modals */}
      <FilterModal
        open={filterModalOpen}
        onOpenChange={setFilterModalOpen}
        onApply={handleFilterApply}
        currentFilters={currentFilters || undefined}
      />
      <SortModal
        open={sortModalOpen}
        onOpenChange={setSortModalOpen}
        onApply={handleSortApply}
        currentSorts={currentSorts}
      />
    </div>
  );
}
