export function getStockTone(quantity) {
  const count = Number(quantity)
  if (count >= 10) return 'good'
  if (count >= 6) return 'warning'
  return 'low'
}

export function getStockParts(stock) {
  const match = String(stock || '').match(/^\s*(\d+(?:\.\d+)?)\s*(.*)\s*$/)
  return {
    quantity: match ? match[1] : '0',
    unit: match && match[2] ? match[2] : 'tablets',
  }
}

export function getScheduleSeriesId(record) {
  if (record?.seriesId) return record.seriesId
  const match = String(record?.id || '').match(/^(pharmacy-generated-schedule-\d+)-\d+$/)
  return match ? match[1] : record?.id
}