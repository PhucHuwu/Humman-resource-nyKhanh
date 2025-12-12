"use client";

import * as React from "react";
import { Search, X, Plus, GripVertical, ArrowUp, ArrowDown } from "lucide-react";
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
import type { SortRule } from "@/lib/validators/employee";

interface SortField {
  key: string;
  label: string;
  visible: boolean;
}

const SORT_FIELDS: SortField[] = [
  { key: "fullName", label: "Họ tên", visible: true },
  { key: "email", label: "Email", visible: true },
  { key: "position", label: "Chức vụ", visible: true },
  { key: "department", label: "Phòng ban", visible: true },
  { key: "status", label: "Trạng thái", visible: true },
  { key: "gender", label: "Giới tính", visible: false },
  { key: "employeeCode", label: "Mã nhân viên", visible: true },
  { key: "salary", label: "Lương", visible: false },
  { key: "dob", label: "Ngày sinh", visible: false },
  { key: "startDate", label: "Ngày bắt đầu", visible: true },
  { key: "endDate", label: "Ngày kết thúc", visible: false },
  { key: "createdAt", label: "Ngày tạo", visible: false },
  { key: "updatedAt", label: "Ngày cập nhật", visible: false },
];

interface SortModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onApply: (sorts: SortRule[]) => void;
  currentSorts?: SortRule[];
}

export function SortModal({
  open,
  onOpenChange,
  onApply,
  currentSorts,
}: SortModalProps) {
  const [search, setSearch] = React.useState("");
  const [sorts, setSorts] = React.useState<SortRule[]>(currentSorts || []);
  const [draggedIndex, setDraggedIndex] = React.useState<number | null>(null);
  const [helpOpen, setHelpOpen] = React.useState(false);

  const filteredFields = React.useMemo(() => {
    if (!search) return SORT_FIELDS;
    const searchLower = search.toLowerCase();
    return SORT_FIELDS.filter((field) =>
      field.label.toLowerCase().includes(searchLower)
    );
  }, [search]);

  const visibleFields = filteredFields.filter((f) => f.visible);
  const hiddenFields = filteredFields.filter((f) => !f.visible);

  const availableFields = SORT_FIELDS.filter(
    (field) => !sorts.some((sort) => sort.field === field.key)
  );

  const handleAddSort = (field: SortField) => {
    const newSort: SortRule = {
      field: field.key,
      direction: "asc",
    };
    setSorts([...sorts, newSort]);
    setSearch("");
  };

  const handleUpdateSort = (index: number, updates: Partial<SortRule>) => {
    const newSorts = [...sorts];
    newSorts[index] = { ...newSorts[index], ...updates };
    setSorts(newSorts);
  };

  const handleRemoveSort = (index: number) => {
    setSorts(sorts.filter((_, i) => i !== index));
  };

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;

    const newSorts = [...sorts];
    const draggedItem = newSorts[draggedIndex];
    newSorts.splice(draggedIndex, 1);
    newSorts.splice(index, 0, draggedItem);

    setSorts(newSorts);
    setDraggedIndex(index);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  const handleApply = () => {
    onApply(sorts);
    onOpenChange(false);
  };

  const handleReset = () => {
    setSorts([]);
    setSearch("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between pr-8">
            <DialogTitle>Sắp xếp nhân viên</DialogTitle>
            <button
              onClick={() => setHelpOpen(true)}
              className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-gray-400 bg-white text-gray-600 hover:bg-gray-50 hover:border-gray-500 transition-colors"
              title="Hướng dẫn sắp xếp"
            >
              <span className="text-sm font-semibold">?</span>
            </button>
          </div>
        </DialogHeader>

        <div className="space-y-4">
          {/* Active Sorts */}
          {sorts.length > 0 && (
            <div className="space-y-2">
              <Label>Thứ tự sắp xếp:</Label>
              <div className="space-y-2">
                {sorts.map((sort, index) => (
                  <SortRuleEditor
                    key={`${sort.field}-${index}`}
                    sort={sort}
                    fields={SORT_FIELDS}
                    index={index}
                    onUpdate={(updates) => handleUpdateSort(index, updates)}
                    onRemove={() => handleRemoveSort(index)}
                    onDragStart={() => handleDragStart(index)}
                    onDragOver={(e) => handleDragOver(e, index)}
                    onDragEnd={handleDragEnd}
                    isDragging={draggedIndex === index}
                  />
                ))}
              </div>
              <p className="text-xs text-muted-foreground">
                Kéo và thả để thay đổi thứ tự ưu tiên sắp xếp
              </p>
            </div>
          )}

          {/* Search Fields */}
          {availableFields.length > 0 && (
            <>
              <div className="space-y-2">
                <Label>Thêm trường sắp xếp:</Label>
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
              {visibleFields.filter((f) =>
                availableFields.some((af) => af.key === f.key)
              ).length > 0 && (
                <div className="space-y-2">
                  <Label className="text-xs text-muted-foreground">
                    Trường hiển thị
                  </Label>
                  <div className="grid grid-cols-2 gap-2">
                    {visibleFields
                      .filter((f) =>
                        availableFields.some((af) => af.key === f.key)
                      )
                      .map((field) => (
                        <button
                          key={field.key}
                          onClick={() => handleAddSort(field)}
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
              {hiddenFields.filter((f) =>
                availableFields.some((af) => af.key === f.key)
              ).length > 0 && (
                <div className="space-y-2">
                  <Label className="text-xs text-muted-foreground">
                    Trường ẩn
                  </Label>
                  <div className="grid grid-cols-2 gap-2">
                    {hiddenFields
                      .filter((f) =>
                        availableFields.some((af) => af.key === f.key)
                      )
                      .map((field) => (
                        <button
                          key={field.key}
                          onClick={() => handleAddSort(field)}
                          className="flex items-center justify-between rounded-md border px-3 py-2 text-sm hover:bg-accent"
                        >
                          <span>{field.label}</span>
                          <Plus className="h-4 w-4" />
                        </button>
                      ))}
                  </div>
                </div>
              )}
            </>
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
            <DialogTitle>Hướng dẫn sắp xếp nhân viên</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 text-sm">
            <div>
              <p className="font-semibold mb-2">Các bước sắp xếp:</p>
              <ol className="list-decimal list-inside space-y-1 ml-2">
                <li>Chọn trường cần sắp xếp từ danh sách</li>
                <li>Chọn hướng: Tăng dần (↑) hoặc Giảm dần (↓)</li>
                <li>Thêm nhiều trường sắp xếp nếu cần</li>
                <li>Kéo thả icon <strong>⋮⋮</strong> để thay đổi thứ tự ưu tiên</li>
              </ol>
            </div>
            <div>
              <p className="font-semibold mb-2">Ví dụ:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Sắp xếp theo Phòng ban (↑), sau đó Lương (↓)</li>
                <li>Danh sách sẽ nhóm theo phòng ban, trong mỗi nhóm sắp theo lương giảm dần</li>
                <li>Thứ tự ưu tiên: trường ở trên sẽ được sắp xếp trước</li>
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

interface SortRuleEditorProps {
  sort: SortRule;
  fields: SortField[];
  index: number;
  onUpdate: (updates: Partial<SortRule>) => void;
  onRemove: () => void;
  onDragStart: () => void;
  onDragOver: (e: React.DragEvent) => void;
  onDragEnd: () => void;
  isDragging: boolean;
}

function SortRuleEditor({
  sort,
  fields,
  index,
  onUpdate,
  onRemove,
  onDragStart,
  onDragOver,
  onDragEnd,
  isDragging,
}: SortRuleEditorProps) {
  const field = fields.find((f) => f.key === sort.field);
  if (!field) return null;

  return (
    <div
      draggable
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDragEnd={onDragEnd}
      className={cn(
        "flex items-center gap-2 rounded-md border p-3 cursor-move transition-opacity",
        isDragging && "opacity-50"
      )}
    >
      <GripVertical className="h-5 w-5 text-muted-foreground shrink-0" />

      <div className="flex items-center gap-2 flex-1">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-xs font-medium">
          {index + 1}
        </span>
        <span className="font-medium">{field.label}</span>
      </div>

      <Select
        value={sort.direction}
        onValueChange={(value: "asc" | "desc") =>
          onUpdate({ direction: value })
        }
      >
        <SelectTrigger className="w-[180px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="asc">
            <div className="flex items-center gap-2">
              <ArrowUp className="h-4 w-4" />
              <span>Tăng dần (A-Z)</span>
            </div>
          </SelectItem>
          <SelectItem value="desc">
            <div className="flex items-center gap-2">
              <ArrowDown className="h-4 w-4" />
              <span>Giảm dần (Z-A)</span>
            </div>
          </SelectItem>
        </SelectContent>
      </Select>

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
