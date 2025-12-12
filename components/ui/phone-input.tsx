"use client";

import * as React from "react";
import { Check, ChevronDown, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { countries, type Country } from "@/lib/countries";

interface PhoneInputProps {
  value?: {
    countryCode: string;
    nationalNumber: string;
  };
  onChange?: (value: {
    countryCode: string;
    nationalNumber: string;
  }) => void;
  error?: string;
  disabled?: boolean;
}

export function PhoneInput({
  value,
  onChange,
  error,
  disabled,
}: PhoneInputProps) {
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");

  const selectedCountry = React.useMemo(() => {
    if (!value?.countryCode) {
      return countries[0]; // Default to Vietnam
    }
    return (
      countries.find((c) => c.dialCode === value.countryCode) || countries[0]
    );
  }, [value?.countryCode]);

  const filteredCountries = React.useMemo(() => {
    if (!search) return countries;
    const searchLower = search.toLowerCase();
    return countries.filter(
      (country) =>
        country.nameVi.toLowerCase().includes(searchLower) ||
        country.name.toLowerCase().includes(searchLower) ||
        country.dialCode.includes(searchLower) ||
        country.code.toLowerCase().includes(searchLower)
    );
  }, [search]);

  const handleCountrySelect = (country: Country) => {
    onChange?.({
      countryCode: country.dialCode,
      nationalNumber: value?.nationalNumber || "",
    });
    setOpen(false);
    setSearch("");
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const number = e.target.value.replace(/[^\d]/g, "");
    // Limit based on selected country's phone length
    const maxLength = selectedCountry.phoneLength;
    if (number.length <= maxLength) {
      onChange?.({
        countryCode: value?.countryCode || countries[0].dialCode,
        nationalNumber: number,
      });
    }
  };

  return (
    <div className="space-y-2">
      <Label htmlFor="phone">Số điện thoại</Label>
      <div className="flex gap-2">
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              role="combobox"
              aria-expanded={open}
              className="w-[140px] justify-between"
              disabled={disabled}
            >
              <span className="flex items-center gap-2">
                <span className="text-lg">{selectedCountry.flag}</span>
                <span className="text-sm">{selectedCountry.dialCode}</span>
              </span>
              <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[300px] p-0" align="start">
            <div className="flex items-center border-b px-3">
              <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
              <input
                placeholder="Tìm kiếm quốc gia..."
                className="flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="max-h-[300px] overflow-y-auto">
              {filteredCountries.length === 0 ? (
                <div className="py-6 text-center text-sm text-muted-foreground">
                  Không tìm thấy quốc gia
                </div>
              ) : (
                filteredCountries.map((country) => (
                  <button
                    key={country.code}
                    onClick={() => handleCountrySelect(country)}
                    className={cn(
                      "flex w-full items-center gap-2 px-3 py-2 text-sm hover:bg-accent",
                      selectedCountry.code === country.code && "bg-accent"
                    )}
                  >
                    <span className="text-lg">{country.flag}</span>
                    <span className="flex-1 text-left">{country.nameVi}</span>
                    <span className="text-muted-foreground">
                      {country.dialCode}
                    </span>
                    {selectedCountry.code === country.code && (
                      <Check className="h-4 w-4" />
                    )}
                  </button>
                ))
              )}
            </div>
          </PopoverContent>
        </Popover>

        <div className="flex-1">
          <Input
            id="phone"
            type="tel"
            placeholder={`Nhập số điện thoại (${selectedCountry.phoneLength} chữ số)`}
            value={value?.nationalNumber || ""}
            onChange={handleNumberChange}
            disabled={disabled}
            maxLength={selectedCountry.phoneLength}
            className={cn(error && "border-red-500")}
          />
        </div>
      </div>
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
}
