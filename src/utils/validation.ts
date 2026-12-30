export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())

/** Accepts local Pakistani and international formats; lenient on spacing and separators. */
export const isPhone = (value: string) => {
  const digits = value.replace(/[^\d+]/g, '')
  return /^\+?\d{9,15}$/.test(digits)
}

export const isNonEmpty = (value: string) => value.trim().length > 0
