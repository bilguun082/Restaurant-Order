export type Locale = "en" | "ru" | "mn" | "hu" | "uz";

export interface LanguageOption {
  code: Locale;
  name: string;
  nativeName: string;
  shortCode: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: "en", name: "English", nativeName: "English", shortCode: "EN" },
  { code: "ru", name: "Russian", nativeName: "Русский", shortCode: "RU" },
  { code: "mn", name: "Mongolian", nativeName: "Монгол", shortCode: "MN" },
  { code: "hu", name: "Hungarian", nativeName: "Magyar", shortCode: "HU" },
  { code: "uz", name: "Uzbek", nativeName: "Oʻzbekcha", shortCode: "UZ" },
];
