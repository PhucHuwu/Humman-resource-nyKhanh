"use client";

import * as React from "react";
import { Search, X, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import type { FilterRule, FilterGroup, FilterOperator } from "@/lib/validators/employee";

interface FilterField {
  key: string;
  label: string;
  type: "string" | "number" | "date" | "enum" | "boolean";
  enumOptions?: { value: string; label: string }[];
  visible: boolean;
}

const FILTER_FIELDS: FilterField[] = [
  { key: "fullName", label: "Họ tên", type: "string", visible: true },
  { key: "email", label: "Email", type: "string", visible: true },
  { key: "position", label: "Chức vụ", type: "string", visible: true },
  { key: "department", label: "Phòng ban", type: "string", visible: true },
  {
    key: "status",
    label: "Trạng thái",
    type: "enum",
    visible: true,
    enumOptions: [
      { value: "ACTIVE", label: "Đang làm" },
      { value: "INACTIVE", label: "Nghỉ việc" },
      { value: "ON_LEAVE", label: "Nghỉ phép" },
    ],
  },
  {
    key: "gender",
    label: "Giới tính",
    type: "enum",
    visible: false,
    enumOptions: [
      { value: "MALE", label: "Nam" },
      { value: "FEMALE", label: "Nữ" },
      { value: "OTHER", label: "Khác" },
    ],
  },
  { key: "employeeCode", label: "Mã nhân viên", type: "string", visible: true },
  { key: "salary", label: "Lương", type: "number", visible: false },
  { key: "dob", label: "Ngày sinh", type: "date", visible: false },
  { key: "startDate", label: "Ngày bắt đầu", type: "date", visible: false },
  { key: "endDate", label: "Ngày kết thúc", type: "date", visible: false },
];

const OPERATORS_BY_TYPE: Record<string, { value: FilterOperator; label: string }[]> = {
  string: [
    { value: "contains", label: "Chứa" },
    { value: "notContains", label: "Không chứa" },
    { value: "equals", label: "Bằng" },
    { value: "notEquals", label: "Không bằng" },
    { value: "startsWith", label: "Bắt đầu với" },
    { value: "endsWith", label: "Kết thúc với" },
  ],
  number: [
    { value: "equals", label: "Bằng" },
    { value: "notEquals", label: "Không bằng" },
    { value: "gt", label: "Lớn hơn" },
    { value: "gte", label: "Lớn hơn hoặc bằng" },
    { value: "lt", label: "Nhỏ hơn" },
    { value: "lte", label: "Nhỏ hơn hoặc bằng" },
    { value: "between", label: "Trong khoảng" },
  ],
  date: [
    { value: "on", label: "Vào ngày" },
    { value: "before", label: "Trước ngày" },
    { value: "after", label: "Sau ngày" },
    { value: "between", label: "Trong khoảng" },
  ],
  enum: [
    { value: "is", label: "Là" },
    { value: "isNot", label: "Không phải" },
  ],
  boolean: [
    { value: "isTrue", label: "Đúng" },
    { value: "isFalse", label: "Sai" },
  ],
};

interface FilterModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onApply: (filterGroup: FilterGroup) => void;
  currentFilters?: FilterGroup;
}

export function FilterModal({
  open,
  onOpenChange,
  onApply,
  currentFilters,
}: FilterModalProps) {
  const [search, setSearch] = React.useState("");
  const [logic, setLogic] = React.useState<"AND" | "OR">(
    currentFilters?.logic || "AND"
  );
  const [rules, setRules] = React.useState<FilterRule[]>(
    currentFilters?.rules || []
  );
  const [selectedField, setSelectedField] = React.useState<FilterField | null>(
    null
  );
  const [helpOpen, setHelpOpen] = React.useState(false);

  const filteredFields = React.useMemo(() => {
    if (!search) return FILTER_FIELDS;
    const searchLower = search.toLowerCase();
    return FILTER_FIELDS.filter((field) =>
      field.label.toLowerCase().includes(searchLower)
    );
  }, [search]);

  const visibleFields = filteredFields.filter((f) => f.visible);
  const hiddenFields = filteredFields.filter((f) => !f.visible);

  const handleAddRule = (field: FilterField) => {
    const operators = OPERATORS_BY_TYPE[field.type];
    const newRule: FilterRule = {
      field: field.key,
      operator: operators[0].value,
      value: "",
    };
    setRules([...rules, newRule]);
    setSelectedField(null);
    setSearch("");
  };

  const handleUpdateRule = (index: number, updates: Partial<FilterRule>) => {
    const newRules = [...rules];
    newRules[index] = { ...newRules[index], ...updates };
    setRules(newRules);
  };

  const handleRemoveRule = (index: number) => {
    setRules(rules.filter((_, i) => i !== index));
  };

  const handleApply = () => {
    onApply({ logic, rules });
    onOpenChange(false);
  };

  const handleReset = () => {
    setRules([]);
    setLogic("AND");
    setSearch("");
    setSelectedField(null);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between pr-8">
            <DialogTitle>Lọc nhân viên</DialogTitle>
            <button
              onClick={() => setHelpOpen(true)}
              className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-gray-400 bg-white text-gray-600 hover:bg-gray-50 hover:border-gray-500 transition-colors"
              title="Hướng dẫn lọc"
            >
              <span className="text-sm font-semibold">?</span>
            </button>
          </div>
        </DialogHeader>

        <div className="space-y-4">
          {/* Logic Selector */}
          {rules.length > 1 && (
            <div className="flex items-center gap-2">
              <Label>Điều kiện:</Label>
              <Select
                value={logic}
                onValueChange={(value: "AND" | "OR") => setLogic(value)}
              >
                <SelectTrigger className="w-[150px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="AND">Thỏa mãn tất cả (AND)</SelectItem>
                  <SelectItem value="OR">Thỏa mãn một (OR)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Active Rules */}
          {rules.length > 0 && (
            <div className="space-y-2">
              <Label>Quy tắc lọc:</Label>
              {rules.map((rule, index) => (
                <FilterRuleEditor
                  key={index}
                  rule={rule}
                  fields={FILTER_FIELDS}
                  onUpdate={(updates) => handleUpdateRule(index, updates)}
                  onRemove={() => handleRemoveRule(index)}
                />
              ))}
            </div>
          )}

          {/* Search Fields */}
          <div className="space-y-2">
            <Label>Thêm điều kiện lọc:</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Tìm kiếm trường..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          {/* Visible Fields */}
          {visibleFields.length > 0 && (
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">
                Trường hiển thị
              </Label>
              <div className="grid grid-cols-2 gap-2">
                {visibleFields.map((field) => (
                  <button
                    key={field.key}
                    onClick={() => handleAddRule(field)}
                    className="flex items-center justify-between rounded-md border px-3 py-2 text-sm hover:bg-accent"
                  >
                    <span>{field.label}</span>
                    <Plus className="h-4 w-4" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Hidden Fields */}
          {hiddenFields.length > 0 && (
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">
                Trường ẩn
              </Label>
              <div className="grid grid-cols-2 gap-2">
                {hiddenFields.map((field) => (
                  <button
                    key={field.key}
                    onClick={() => handleAddRule(field)}
                    className="flex items-center justify-between rounded-md border px-3 py-2 text-sm hover:bg-accent"
                  >
                    <span>{field.label}</span>
                    <Plus className="h-4 w-4" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleReset}>
            Đặt lại
          </Button>
          <Button onClick={handleApply}>Áp dụng</Button>
        </DialogFooter>
      </DialogContent>

      {/* Help Dialog */}
      <Dialog open={helpOpen} onOpenChange={setHelpOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Hướng dẫn lọc nhân viên</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 text-sm">
            <div>
              <p className="font-semibold mb-2">Các bước lọc:</p>
              <ol className="list-decimal list-inside space-y-1 ml-2">
                <li>Chọn trường cần lọc từ danh sách</li>
                <li>Chọn toán tử (chứa, bằng, lớn hơn...)</li>
                <li>Nhập giá trị cần lọc</li>
                <li>Thêm nhiều điều kiện nếu cần</li>
                <li>Chọn logic AND (thỏa mãn tất cả) hoặc OR (thỏa mãn một trong các điều kiện)</li>
              </ol>
            </div>
            <div>
              <p className="font-semibold mb-2">Ví dụ:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Lọc phòng ban "IT" <strong>VÀ</strong> trạng thái "Đang làm"</li>
                <li>Lọc lương &gt; 10.000.000 <strong>HOẶC</strong> chức vụ chứa "Trưởng"</li>
                <li>Lọc ngày bắt đầu sau 01/01/2024 <strong>VÀ</strong> email chứa "@company.com"</li>
              </ul>
            </div>
          </div>
          <DialogFooter>
            <Button onClick={() => setHelpOpen(false)}>Đã hiểu</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Dialog>
  );
}

interface FilterRuleEditorProps {
  rule: FilterRule;
  fields: FilterField[];
  onUpdate: (updates: Partial<FilterRule>) => void;
  onRemove: () => void;
}

function FilterRuleEditor({
  rule,
  fields,
  onUpdate,
  onRemove,
}: FilterRuleEditorProps) {
  const field = fields.find((f) => f.key === rule.field);
  if (!field) return null;

  const operators = OPERATORS_BY_TYPE[field.type];
  const showValue2 = rule.operator === "between";

  return (
    <div className="flex items-start gap-2 rounded-md border p-3">
      <div className="flex-1 space-y-2">
        <div className="grid grid-cols-2 gap-2">
          {/* Field Name */}
          <div>
            <Label className="text-xs">Trường</Label>
            <div className="text-sm font-medium">{field.label}</div>
          </div>

          {/* Operator */}
          <div>
            <Label className="text-xs">Toán tử</Label>
            <Select
              value={rule.operator}
              onValueChange={(value: FilterOperator) =>
                onUpdate({ operator: value })
              }
            >
              <SelectTrigger className="h-9">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {operators.map((op) => (
                  <SelectItem key={op.value} value={op.value}>
                    {op.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Value Input(s) */}
        {rule.operator !== "isTrue" && rule.operator !== "isFalse" && (
          <div className={cn("grid gap-2", showValue2 && "grid-cols-2")}>
            <div>
              <Label className="text-xs">Giá trị</Label>
              {field.type === "enum" ? (
                <Select
                  value={rule.value}
                  onValueChange={(value) => onUpdate({ value })}
                >
                  <SelectTrigger className="h-9">
                    <SelectValue placeholder="Chọn..." />
                  </SelectTrigger>
                  <SelectContent>
                    {field.enumOptions?.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <Input
                  type={field.type === "number" ? "number" : field.type === "date" ? "date" : "text"}
                  value={rule.value}
                  onChange={(e) => onUpdate({ value: e.target.value })}
                  placeholder="Nhập giá trị..."
                  className="h-9"
                />
              )}
            </div>

            {showValue2 && (
              <div>
                <Label className="text-xs">Đến</Label>
                <Input
                  type={field.type === "number" ? "number" : field.type === "date" ? "date" : "text"}
                  value={rule.value2 || ""}
                  onChange={(e) => onUpdate({ value2: e.target.value })}
                  placeholder="Nhập giá trị..."
                  className="h-9"
                />
              </div>
            )}
          </div>
        )}
      </div>

      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 shrink-0"
        onClick={onRemove}
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  );
}
