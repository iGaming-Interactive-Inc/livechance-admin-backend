'use strict'

const DANGEROUS_CSV_PREFIX = /^[=+\-@]/

export const sanitizeCsvValue = (value) => {
  if (value === null || value === undefined) {
    return ''
  }

  let stringValue = String(value)

  if (DANGEROUS_CSV_PREFIX.test(stringValue)) {
    stringValue = `'${stringValue}`
  }

  const escapedValue = stringValue.replace(/"/g, '""')

  return `"${escapedValue}"`
}

export const convertToCsv = (rows, headers) => {
  const headerLine = headers.map(header => sanitizeCsvValue(header.label)).join(',')

  const dataLines = rows.map(row => {
    return headers.map(header => sanitizeCsvValue(row[header.key])).join(',')
  })

  return [headerLine, ...dataLines].join('\n')
}
