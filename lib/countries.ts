export interface Country {
  code: string;
  name: string;
  nameVi: string;
  dialCode: string;
  flag: string;
  phoneLength: number; // Maximum phone number length (excluding country code)
}

export const countries: Country[] = [
  { code: "VN", name: "Vietnam", nameVi: "Việt Nam", dialCode: "+84", flag: "🇻🇳", phoneLength: 10 },
  { code: "US", name: "United States", nameVi: "Hoa Kỳ", dialCode: "+1", flag: "🇺🇸", phoneLength: 10 },
  { code: "GB", name: "United Kingdom", nameVi: "Vương quốc Anh", dialCode: "+44", flag: "🇬🇧", phoneLength: 10 },
  { code: "CN", name: "China", nameVi: "Trung Quốc", dialCode: "+86", flag: "🇨🇳", phoneLength: 11 },
  { code: "JP", name: "Japan", nameVi: "Nhật Bản", dialCode: "+81", flag: "🇯🇵", phoneLength: 10 },
  { code: "KR", name: "South Korea", nameVi: "Hàn Quốc", dialCode: "+82", flag: "🇰🇷", phoneLength: 10 },
  { code: "SG", name: "Singapore", nameVi: "Singapore", dialCode: "+65", flag: "🇸🇬", phoneLength: 8 },
  { code: "TH", name: "Thailand", nameVi: "Thái Lan", dialCode: "+66", flag: "🇹🇭", phoneLength: 9 },
  { code: "MY", name: "Malaysia", nameVi: "Malaysia", dialCode: "+60", flag: "🇲🇾", phoneLength: 10 },
  { code: "ID", name: "Indonesia", nameVi: "Indonesia", dialCode: "+62", flag: "🇮🇩", phoneLength: 11 },
  { code: "PH", name: "Philippines", nameVi: "Philippines", dialCode: "+63", flag: "🇵🇭", phoneLength: 10 },
  { code: "IN", name: "India", nameVi: "Ấn Độ", dialCode: "+91", flag: "🇮🇳", phoneLength: 10 },
  { code: "AU", name: "Australia", nameVi: "Úc", dialCode: "+61", flag: "🇦🇺", phoneLength: 9 },
  { code: "NZ", name: "New Zealand", nameVi: "New Zealand", dialCode: "+64", flag: "🇳🇿", phoneLength: 9 },
  { code: "CA", name: "Canada", nameVi: "Canada", dialCode: "+1", flag: "🇨🇦", phoneLength: 10 },
  { code: "FR", name: "France", nameVi: "Pháp", dialCode: "+33", flag: "🇫🇷", phoneLength: 9 },
  { code: "DE", name: "Germany", nameVi: "Đức", dialCode: "+49", flag: "🇩🇪", phoneLength: 11 },
  { code: "IT", name: "Italy", nameVi: "Ý", dialCode: "+39", flag: "🇮🇹", phoneLength: 10 },
  { code: "ES", name: "Spain", nameVi: "Tây Ban Nha", dialCode: "+34", flag: "🇪🇸", phoneLength: 9 },
  { code: "RU", name: "Russia", nameVi: "Nga", dialCode: "+7", flag: "🇷🇺", phoneLength: 10 },
  { code: "BR", name: "Brazil", nameVi: "Brazil", dialCode: "+55", flag: "🇧🇷", phoneLength: 11 },
  { code: "MX", name: "Mexico", nameVi: "Mexico", dialCode: "+52", flag: "🇲🇽", phoneLength: 10 },
  { code: "AE", name: "United Arab Emirates", nameVi: "UAE", dialCode: "+971", flag: "🇦🇪", phoneLength: 9 },
  { code: "SA", name: "Saudi Arabia", nameVi: "Ả Rập Xê Út", dialCode: "+966", flag: "🇸🇦", phoneLength: 9 },
];

export function getCountryByCode(code: string): Country | undefined {
  return countries.find((c) => c.code === code);
}

export function getCountryByDialCode(dialCode: string): Country | undefined {
  return countries.find((c) => c.dialCode === dialCode);
}
