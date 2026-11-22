export type Locale = "en" | "ar";
export type Localized<T = string> = Record<Locale, T>;

export const localePaths = { en: "/", ar: "/ar" } satisfies Record<Locale, string>;

const numberFormats = {
    en: new Intl.NumberFormat("en", { useGrouping: false }),
    ar: new Intl.NumberFormat("ar-PS-u-nu-arab", { useGrouping: false }),
};

const monthFormats = {
    en: new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" }),
    ar: new Intl.DateTimeFormat("ar-EG-u-nu-arab", { month: "long", year: "numeric", timeZone: "UTC" }),
};

export function formatNumber(value: number, locale: Locale) {
    return numberFormats[locale].format(value);
}

export function formatMonth(value: string, locale: Locale) {
    return monthFormats[locale].format(new Date(`${value}-01T00:00:00Z`));
}
