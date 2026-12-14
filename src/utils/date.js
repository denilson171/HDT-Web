function pad2(value) {
  return String(value).padStart(2, '0')
}

function parseDateValue(value) {
  if (!value) return null
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value
  }

  const raw = String(value).trim()
  if (!raw) return null

  // Tangani string YYYY-MM-DD sebagai waktu lokal agar tidak bergeser oleh zona waktu UTC
  const dateOnlyMatch = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (dateOnlyMatch) {
    const [, year, month, day] = dateOnlyMatch
    return new Date(Number(year), Number(month) - 1, Number(day))
  }

  const normalized = raw.includes(' ') && !raw.includes('T') ? raw.replace(' ', 'T') : raw
  const parsed = new Date(normalized)
  return Number.isNaN(parsed.getTime()) ? null : parsed
}

export function getTodayISODate() {
  const now = new Date()
  return `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}`
}

export function formatISODate(value) {
  if (!value) return '-'
  const raw = String(value).trim()
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw

  const date = parseDateValue(value)
  if (!date) return raw || '-'
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`
}

export function formatISODateTime(value) {
  if (!value) return '-'
  const date = parseDateValue(value)
  if (!date) return String(value)

  const datePart = `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`
  const timePart = `${pad2(date.getHours())}:${pad2(date.getMinutes())}:${pad2(date.getSeconds())}`
  return `${datePart} ${timePart}`
}

export function formatISOTime(value) {
  if (!value) return '-'
  const raw = String(value).trim()
  if (/^\d{2}:\d{2}$/.test(raw)) return raw

  const date = parseDateValue(value)
  if (!date) return raw || '-'
  return `${pad2(date.getHours())}:${pad2(date.getMinutes())}`
}

export function calculateAgeFromISODate(dateOfBirth) {
  const birth = parseDateValue(dateOfBirth)
  if (!birth) return ''

  const today = new Date()
  let age = today.getFullYear() - birth.getFullYear()
  const monthDiff = today.getMonth() - birth.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age -= 1
  }
  return age >= 0 ? `${age} years` : ''
}