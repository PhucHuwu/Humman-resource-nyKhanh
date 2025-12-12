"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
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
import { PhoneInput } from "@/components/ui/phone-input";
import { AddressInput } from "@/components/ui/address-input";
import { employeeSchema, type Employee } from "@/lib/validators/employee";

interface EmployeeFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: any) => Promise<void>;
  employee?: any;
  mode: "create" | "edit";
}

export function EmployeeFormModal({
  open,
  onOpenChange,
  onSubmit,
  employee,
  mode,
}: EmployeeFormModalProps) {
  const [loading, setLoading] = React.useState(false);
  const [avatarPreview, setAvatarPreview] = React.useState<string | null>(null);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    reset,
  } = useForm({
    resolver: zodResolver(employeeSchema),
    defaultValues: employee || {
      status: "ACTIVE",
      gender: "MALE",
      phone: {
        countryCode: "+84",
        nationalNumber: "",
      },
      address: {
        address1: "",
        address2: "",
        city: "",
        state: "",
        postcode: "",
        country: "VN",
      },
    },
  });

  // Helper to get error message as string
  const getErrorMessage = (error: any): string | undefined => {
    if (!error) return undefined;
    if (typeof error === 'string') return error;
    if (error.message) return String(error.message);
    return undefined;
  };

  React.useEffect(() => {
    if (open) {
      if (employee) {
        // Format dates for input[type="date"] which expects yyyy-MM-dd
        const formattedEmployee = {
          ...employee,
          dob: employee.dob ? new Date(employee.dob).toISOString().split('T')[0] : '',
          startDate: employee.startDate ? new Date(employee.startDate).toISOString().split('T')[0] : '',
          endDate: employee.endDate ? new Date(employee.endDate).toISOString().split('T')[0] : null,
        };
        reset(formattedEmployee);
        setAvatarPreview(employee.avatarUrl || null);
      } else {
        // Clear form when no employee (create mode)
        reset({
          status: "ACTIVE",
          gender: "MALE",
          phone: {
            countryCode: "+84",
            nationalNumber: "",
          },
          address: {
            address1: "",
            address2: "",
            city: "",
            state: "",
            postcode: "",
            country: "VN",
          },
        });
        setAvatarPreview(null);
      }
    }
  }, [open, employee, reset]);

  const phoneValue = watch("phone");
  const addressValue = watch("address");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Vui lòng chọn file ảnh');
        return;
      }
      
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('Kích thước file không được vượt quá 5MB');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setValue('avatarUrl', base64String);
        setAvatarPreview(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const onFormSubmit = async (data: any) => {
    try {
      setLoading(true);
      
      // Set default avatar if no avatar provided
      if (!data.avatarUrl) {
        data.avatarUrl = '/images/default-avatar.png';
      }
      
      await onSubmit(data);
      reset({
        status: "ACTIVE",
        gender: "MALE",
        phone: {
          countryCode: "+84",
          nationalNumber: "",
        },
        address: {
          address1: "",
          address2: "",
          city: "",
          state: "",
          postcode: "",
          country: "VN",
        },
      });
      setAvatarPreview(null);
      onOpenChange(false);
    } catch (error) {
      console.error("Form submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {mode === "create" ? "Thêm nhân viên mới" : "Cập nhật nhân viên"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Thông tin cơ bản</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">
                  Họ và tên <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="fullName"
                  {...register("fullName")}
                  placeholder="Nhập họ và tên"
                />
                {errors.fullName?.message && (
                  <p className="text-sm text-red-500">{String(errors.fullName.message)}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">
                  Email <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  {...register("email")}
                  placeholder="Nhập email"
                />
                {errors.email?.message && (
                  <p className="text-sm text-red-500">{String(errors.email.message)}</p>
                )}
              </div>
            </div>

            <PhoneInput
              value={phoneValue}
              onChange={(value) => setValue("phone", value)}
              error={
                errors.phone?.message 
                  ? String(errors.phone.message)
                  : (errors.phone as any)?.countryCode?.message 
                    ? String((errors.phone as any).countryCode.message)
                    : (errors.phone as any)?.nationalNumber?.message
                      ? String((errors.phone as any).nationalNumber.message)
                      : undefined
              }
            />

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="employeeCode">
                  Mã nhân viên <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="employeeCode"
                  {...register("employeeCode")}
                  placeholder="Nhập mã nhân viên"
                />
                {errors.employeeCode?.message && (
                  <p className="text-sm text-red-500">{String(errors.employeeCode.message)}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="position">
                  Chức vụ <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="position"
                  {...register("position")}
                  placeholder="Nhập chức vụ"
                />
                {errors.position?.message && (
                  <p className="text-sm text-red-500">{String(errors.position.message)}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="department">
                  Phòng ban <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="department"
                  {...register("department")}
                  placeholder="Nhập phòng ban"
                />
                {errors.department?.message && (
                  <p className="text-sm text-red-500">{String(errors.department.message)}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="status">
                  Trạng thái <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={watch("status")}
                  onValueChange={(value) => setValue("status", value as any)}
                >
                  <SelectTrigger id="status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ACTIVE">Đang làm</SelectItem>
                    <SelectItem value="INACTIVE">Nghỉ việc</SelectItem>
                    <SelectItem value="ON_LEAVE">Nghỉ phép</SelectItem>
                  </SelectContent>
                </Select>
                {errors.status?.message && (
                  <p className="text-sm text-red-500">{String(errors.status.message)}</p>
                )}
              </div>
            </div>
          </div>

          {/* Personal Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Thông tin cá nhân</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="dob">
                  Ngày sinh <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="dob"
                  type="date"
                  {...register("dob")}
                />
                {errors.dob?.message && (
                  <p className="text-sm text-red-500">{String(errors.dob.message)}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="gender">
                  Giới tính <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={watch("gender")}
                  onValueChange={(value) => setValue("gender", value as any)}
                >
                  <SelectTrigger id="gender">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="MALE">Nam</SelectItem>
                    <SelectItem value="FEMALE">Nữ</SelectItem>
                    <SelectItem value="OTHER">Khác</SelectItem>
                  </SelectContent>
                </Select>
                {errors.gender?.message && (
                  <p className="text-sm text-red-500">{String(errors.gender.message)}</p>
                )}
              </div>
            </div>

            <AddressInput
              value={addressValue}
              onChange={(value) => setValue("address", value)}
              errors={
                errors.address
                  ? {
                      address1: (errors.address as any).address1?.message ? String((errors.address as any).address1.message) : undefined,
                      address2: (errors.address as any).address2?.message ? String((errors.address as any).address2.message) : undefined,
                      city: (errors.address as any).city?.message ? String((errors.address as any).city.message) : undefined,
                      state: (errors.address as any).state?.message ? String((errors.address as any).state.message) : undefined,
                      postcode: (errors.address as any).postcode?.message ? String((errors.address as any).postcode.message) : undefined,
                      country: (errors.address as any).country?.message ? String((errors.address as any).country.message) : undefined,
                    }
                  : undefined
              }
            />
          </div>

          {/* Employment Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Thông tin làm việc</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startDate">
                  Ngày bắt đầu <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="startDate"
                  type="date"
                  {...register("startDate")}
                />
                {errors.startDate?.message && (
                  <p className="text-sm text-red-500">{String(errors.startDate.message)}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="endDate">Ngày kết thúc</Label>
                <Input
                  id="endDate"
                  type="date"
                  {...register("endDate")}
                />
                {errors.endDate?.message && (
                  <p className="text-sm text-red-500">{String(errors.endDate.message)}</p>
                )}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="salary">
                Lương <span className="text-red-500">*</span>
              </Label>
              <Input
                id="salary"
                type="number"
                step="0.01"
                {...register("salary", { valueAsNumber: true })}
                placeholder="Nhập lương"
              />
              {errors.salary?.message && (
                <p className="text-sm text-red-500">{String(errors.salary.message)}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="avatar">Ảnh đại diện</Label>
              <div className="flex items-start gap-4">
                <div className="flex-1">
                  <Input
                    id="avatar"
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="cursor-pointer"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Chọn file ảnh (tối đa 5MB). Bỏ trống để sử dụng ảnh mặc định.
                  </p>
                </div>
                {avatarPreview && (
                  <div className="shrink-0">
                    <img
                      src={avatarPreview}
                      alt="Preview"
                      className="w-20 h-20 rounded-full object-cover border-2 border-border"
                    />
                  </div>
                )}
              </div>
              {errors.avatarUrl?.message && (
                <p className="text-sm text-red-500">{String(errors.avatarUrl.message)}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="note">Ghi chú</Label>
              <Input
                id="note"
                {...register("note")}
                placeholder="Nhập ghi chú (tùy chọn)"
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={loading}
            >
              Hủy
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Đang xử lý..." : mode === "create" ? "Thêm" : "Cập nhật"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}