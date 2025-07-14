import { omitBy, isNil } from 'lodash'
import moment from 'moment'
import { v4 as uuidv4 } from 'uuid'

export const safeStringify = (object) => {
  return JSON.stringify(object).replace(/</g, '\\u003c')
}

export const getValidFilters = (filters) => {
  return omitBy(filters, isNil)
}

export const isValidDate = (date, day) => {
  if (moment(date).format('MM/DD/YYYY') !== 'Invalid date') {
    if (day === 'end') return moment(date).endOf('day').toDate()
    else return moment(date).startOf('day').toDate()
  }
  return null
}

export const filterValues = (filter) => {
  const filterObject = {}
  for (const key in filter) {
    if (filter[key] !== null) {
      if (key === 'startDate' || key === 'endDate' || key === 'fromRegistration' || key === 'toRegistration') {
        filterObject[key] = moment(filter[key]).format('YYYY-MM-DD')
      } else if ((typeof filter[key] === 'boolean') || filter[key].trim() !== '') {
        filterObject[key] = filter[key]
      }
    }
  }
  return filterObject
}

export const capitalize = (string) =>
  string && string[0].toUpperCase() + string.slice(1)

export const appendMultipleToFormData = (values) => {
  const data = new FormData()
  Object.keys(values).forEach(key => {
    const value = values[key]
    if (Object.prototype.hasOwnProperty.call(values, key)) {
      if (value instanceof File) {
        data.append(key, value)
      } else if (typeof value === 'object') {
        data.append(key, JSON.stringify(value))
      } else {
        data.append(key, value)
      }
    }
  })
  return data
}

export const generateStreamId = () => {
  const uuid = uuidv4().replace(/-/g, '')
  const uniqueID = uuid.substring(0, 6)
  return uniqueID
}
