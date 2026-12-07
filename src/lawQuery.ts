/** Adresteki `?law=N` değerini okur; 1–17 dışı yok sayılır. */
export function parseLaw(value: unknown): number | undefined {
  const no = Number(value)
  return Number.isInteger(no) && no >= 1 && no <= 17 ? no : undefined
}

/** Yönlendirmeye eklenecek sorgu; kural yoksa boş. */
export const lawQuery = (law: number | null | undefined): Record<string, string> =>
  law ? { law: String(law) } : {}
