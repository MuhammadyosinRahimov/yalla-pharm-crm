// ============================================
// Enum constants synced with backend C# enums
// ============================================

// Gender - Пол
export const Gender = { Male: 1, Female: 2 } as const;
export const GenderLabels: Record<number, string> = {
  1: "Мужской",
  2: "Женский",
};

// Language - Язык
export const Language = { Russian: 1, Tajik: 2 } as const;
export const LanguageLabels: Record<number, string> = {
  1: "Русский",
  2: "Таджикский",
};

// FamilyStatus - Семейное положение
export const FamilyStatus = { Single: 1, Married: 2, Divorced: 3, Widowed: 4 } as const;
export const FamilyStatusLabels: Record<number, string> = {
  1: "Холост/Не замужем",
  2: "Женат/Замужем",
  3: "Разведён(а)",
  4: "Вдовец/Вдова",
};

// EconomicStanding - Экономическое положение
export const EconomicStanding = { Low: 1, Middle: 2, High: 3 } as const;
export const EconomicStandingLabels: Record<number, string> = {
  1: "Низкий",
  2: "Средний",
  3: "Высокий",
};

// TypeOfClient - Тип клиента
export const TypeOfClient = { Regular: 1, VIP: 2, Wholesale: 3 } as const;
export const TypeOfClientLabels: Record<number, string> = {
  1: "Обычный",
  2: "VIP",
  3: "Оптовый",
};

// ContactType - Тип контакта
export const ContactType = { Phone: 1, Telegram: 2, WhatsApp: 3, Email: 4 } as const;
export const ContactTypeLabels: Record<number, string> = {
  1: "Телефон",
  2: "Telegram",
  3: "WhatsApp",
  4: "Email",
};

// MarkupType - Тип наценки (для аптеки)
export const MarkupType = { Percentage: 1, Fixed: 2 } as const;
export const MarkupTypeLabels: Record<number, string> = {
  1: "Процент",
  2: "Фиксированная",
};

// PharmacyPayoutMethod - Способ выплаты аптеке
export const PharmacyPayoutMethod = { Cash: 1, BankTransfer: 2, Card: 3 } as const;
export const PharmacyPayoutMethodLabels: Record<number, string> = {
  1: "Наличные",
  2: "Банковский перевод",
  3: "Карта",
};

// UserRole - Роль пользователя
export const UserRole = { Operator: 1, Courier: 2, Administrator: 3, SuperAdmin: 4 } as const;
export const UserRoleLabels: Record<number, string> = {
  1: "Оператор",
  2: "Курьер",
  3: "Администратор",
  4: "Супер Админ",
};

// ============================================
// Helper function to get options for Select
// ============================================
export function getEnumOptions<T extends Record<string, number>>(
  enumObj: T,
  labels: Record<number, string>
): Array<{ value: string; label: string }> {
  return Object.values(enumObj).map((value) => ({
    value: String(value),
    label: labels[value] || String(value),
  }));
}

// Pre-built options for Select components
export const genderOptions = getEnumOptions(Gender, GenderLabels);
export const languageOptions = getEnumOptions(Language, LanguageLabels);
export const familyStatusOptions = getEnumOptions(FamilyStatus, FamilyStatusLabels);
export const economicStandingOptions = getEnumOptions(EconomicStanding, EconomicStandingLabels);
export const typeOfClientOptions = getEnumOptions(TypeOfClient, TypeOfClientLabels);
export const contactTypeOptions = getEnumOptions(ContactType, ContactTypeLabels);
export const markupTypeOptions = getEnumOptions(MarkupType, MarkupTypeLabels);
export const pharmacyPayoutMethodOptions = getEnumOptions(PharmacyPayoutMethod, PharmacyPayoutMethodLabels);
export const userRoleOptions = getEnumOptions(UserRole, UserRoleLabels);
