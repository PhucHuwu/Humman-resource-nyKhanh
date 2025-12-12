"use client";

import * as React from "react";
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
import { countries } from "@/lib/countries";
import type { Address } from "@/lib/validators/employee";

interface AddressInputProps {
  value?: Address;
  onChange?: (value: Address) => void;
  errors?: Partial<Record<keyof Address, string>>;
  disabled?: boolean;
}

export function AddressInput({
  value,
  onChange,
  errors,
  disabled,
}: AddressInputProps) {
  const handleFieldChange = (field: keyof Address, fieldValue: string) => {
    onChange?.({
      address1: value?.address1 || "",
      address2: value?.address2 || "",
      city: value?.city || "",
      state: value?.state || "",
      postcode: value?.postcode || "",
      country: value?.country || "",
      ...value,
      [field]: fieldValue,
    });
  };

  return (
    <div className="space-y-4">
      {/* Address 1 */}
      <div className="space-y-2">
        <Label htmlFor="address1">
          Địa chỉ 1 <span className="text-red-500">*</span>
        </Label>
        <Input
          id="address1"
          placeholder="Nhập địa chỉ 1"
          value={value?.address1 || ""}
          onChange={(e) => handleFieldChange("address1", e.target.value)}
          disabled={disabled}
          className={cn(errors?.address1 && "border-red-500")}
        />
        {errors?.address1 && (
          <p className="text-sm text-red-500">{errors.address1}</p>
        )}
      </div>

      {/* Address 2 */}
      <div className="space-y-2">
        <Label htmlFor="address2">Địa chỉ 2</Label>
        <Input
          id="address2"
          placeholder="Nhập địa chỉ 2 (tùy chọn)"
          value={value?.address2 || ""}
          onChange={(e) => handleFieldChange("address2", e.target.value)}
          disabled={disabled}
        />
      </div>

      {/* City and State */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="city">
            Thành phố <span className="text-red-500">*</span>
          </Label>
          <Input
            id="city"
            placeholder="Nhập thành phố"
            value={value?.city || ""}
            onChange={(e) => handleFieldChange("city", e.target.value)}
            disabled={disabled}
            className={cn(errors?.city && "border-red-500")}
          />
          {errors?.city && (
            <p className="text-sm text-red-500">{errors.city}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="state">
            Tỉnh/Thành <span className="text-red-500">*</span>
          </Label>
          <Input
            id="state"
            placeholder="Nhập tỉnh/thành"
            value={value?.state || ""}
            onChange={(e) => handleFieldChange("state", e.target.value)}
            disabled={disabled}
            className={cn(errors?.state && "border-red-500")}
          />
          {errors?.state && (
            <p className="text-sm text-red-500">{errors.state}</p>
          )}
        </div>
      </div>

      {/* Postcode and Country */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="postcode">
            Mã bưu điện <span className="text-red-500">*</span>
          </Label>
          <Input
            id="postcode"
            placeholder="Nhập mã bưu điện"
            value={value?.postcode || ""}
            onChange={(e) => handleFieldChange("postcode", e.target.value)}
            disabled={disabled}
            className={cn(errors?.postcode && "border-red-500")}
          />
          {errors?.postcode && (
            <p className="text-sm text-red-500">{errors.postcode}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="country">
            Quốc gia <span className="text-red-500">*</span>
          </Label>
          <Select
            value={value?.country || ""}
            onValueChange={(val) => handleFieldChange("country", val)}
            disabled={disabled}
          >
            <SelectTrigger
              id="country"
              className={cn(errors?.country && "border-red-500")}
            >
              <SelectValue placeholder="Chọn quốc gia" />
            </SelectTrigger>
            <SelectContent>
              {countries.map((country) => (
                <SelectItem key={country.code} value={country.code}>
                  <div className="flex items-center gap-2">
                    <span>{country.flag}</span>
                    <span>{country.nameVi}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors?.country && (
            <p className="text-sm text-red-500">{errors.country}</p>
          )}
        </div>
      </div>
    </div>
  );
}
