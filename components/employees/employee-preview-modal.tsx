"use client";

import * as React from "react";
import { format } from "date-fns";
import { vi } from "date-fns/locale";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getCountryByCode } from "@/lib/countries";

interface EmployeePreviewModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  employee: any;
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

export function EmployeePreviewModal({
  open,
  onOpenChange,
  employee,
}: EmployeePreviewModalProps) {
  if (!employee) return null;

  const country = getCountryByCode(employee.address?.country);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Chi tiết nhân viên</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Avatar and Status */}
          <div className="flex items-start gap-4">
            {employee.avatarUrl && (
              <img
                src={employee.avatarUrl}
                alt={employee.fullName}
                className="h-24 w-24 rounded-full object-cover"
              />
            )}
            <div className="flex-1">
              <h2 className="text-2xl font-bold">{employee.fullName}</h2>
              <p className="text-muted-foreground">{employee.position}</p>
              <div className="mt-2">
                <Badge variant={STATUS_LABELS[employee.status].variant}>
                  {STATUS_LABELS[employee.status].label}
                </Badge>
              </div>
            </div>
          </div>

          <Separator />

          {/* Basic Information */}
          <div className="rounded-lg border bg-muted/30 p-6 space-y-4">
            <h3 className="text-lg font-semibold text-primary">Thông tin cơ bản</h3>
            <div className="grid grid-cols-2 gap-x-8 gap-y-5">
              <div className="space-y-2">
                <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Mã nhân viên</Label>
                <p className="text-sm font-semibold">{employee.employeeCode}</p>
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Email</Label>
                <p className="text-sm font-semibold break-all">{employee.email}</p>
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Số điện thoại</Label>
                <p className="text-sm font-semibold">
                  {employee.phone?.countryCode} {employee.phone?.nationalNumber}
                </p>
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Phòng ban</Label>
                <p className="text-sm font-semibold">{employee.department}</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Personal Information */}
          <div className="rounded-lg border bg-muted/30 p-6 space-y-4">
            <h3 className="text-lg font-semibold text-primary">Thông tin cá nhân</h3>
            <div className="grid grid-cols-2 gap-x-8 gap-y-5">
              <div className="space-y-2">
                <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Ngày sinh</Label>
                <p className="text-sm font-semibold">
                  {format(new Date(employee.dob), "dd/MM/yyyy", { locale: vi })}
                </p>
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Giới tính</Label>
                <p className="text-sm font-semibold">{GENDER_LABELS[employee.gender]}</p>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Địa chỉ</Label>
              <div className="space-y-1">
                <p className="text-sm font-semibold">
                  {employee.address?.address1}
                  {employee.address?.address2 && `, ${employee.address.address2}`}
                </p>
                <p className="text-sm font-semibold">
                  {employee.address?.city}, {employee.address?.state}{" "}
                  {employee.address?.postcode}
                </p>
                <p className="text-sm font-semibold">
                  {country?.flag} {country?.nameVi}
                </p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Employment Information */}
          <div className="rounded-lg border bg-muted/30 p-6 space-y-4">
            <h3 className="text-lg font-semibold text-primary">Thông tin làm việc</h3>
            <div className="grid grid-cols-2 gap-x-8 gap-y-5">
              <div className="space-y-2">
                <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Ngày bắt đầu</Label>
                <p className="text-sm font-semibold">
                  {format(new Date(employee.startDate), "dd/MM/yyyy", { locale: vi })}
                </p>
              </div>
              {employee.endDate && (
                <div className="space-y-2">
                  <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Ngày kết thúc</Label>
                  <p className="text-sm font-semibold">
                    {format(new Date(employee.endDate), "dd/MM/yyyy", { locale: vi })}
                  </p>
                </div>
              )}
              <div className="space-y-2">
                <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Lương</Label>
                <p className="text-sm font-semibold">
                  {new Intl.NumberFormat("vi-VN", {
                    style: "currency",
                    currency: "VND",
                  }).format(employee.salary)}
                </p>
              </div>
            </div>

            {employee.note && (
              <div className="space-y-2 pt-2">
                <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Ghi chú</Label>
                <p className="text-sm font-semibold">{employee.note}</p>
              </div>
            )}
          </div>

          <Separator />

          {/* Metadata */}
          <div className="rounded-lg border bg-muted/20 p-4 space-y-2 text-xs text-muted-foreground">
            <div className="flex items-center justify-between">
              <span className="font-medium">Ngày tạo:</span>
              <span>
                {format(new Date(employee.createdAt), "dd/MM/yyyy HH:mm", {
                  locale: vi,
                })}
              </span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="font-medium">Cập nhật lần cuối:</span>
              <span>
                {format(new Date(employee.updatedAt), "dd/MM/yyyy HH:mm", {
                  locale: vi,
                })}
              </span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
