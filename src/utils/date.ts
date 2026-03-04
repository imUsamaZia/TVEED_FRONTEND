// import { Views } from "@/components/UI/table/dateFilter/DatePickerProvider"

// export const firstDateOfMonth = (selectedYear: number, selectedMonth: number, date: number): number => {
// 	const newDate = new Date(0)
// 	newDate.setFullYear(selectedYear, selectedMonth, date)
// 	return newDate.setHours(0, 0, 0, 0)
// }

// export const addDays = (date: number, amount: number): number => {
// 	const newDate = new Date(date)
// 	return newDate.setDate(newDate.getDate() + amount)
// }

// export const dayDiff = (day: number, from: number): number => {
// 	return (day - from + 7) % 7
// }

// export const dayOfTheWeekOf = (baseDate: number, dayOfWeek: number, weekStart: number = 0): number => {
// 	const baseDay = new Date(baseDate).getDay()
// 	return addDays(baseDate, dayDiff(dayOfWeek, weekStart) - dayDiff(baseDay, weekStart))
// }

// export const addMonths = (date: Date, amount: number): number => {
// 	const newDate = date
// 	const monthsToSet = newDate.getMonth() + amount
// 	let expectedMonth = monthsToSet % 12
// 	if (expectedMonth < 0) {
// 		expectedMonth += 12
// 	}

// 	const time = newDate.setMonth(monthsToSet)
// 	return newDate.getMonth() !== expectedMonth ? newDate.setDate(0) : time
// }

// export const addYears = (date: Date, amount: number): number => {
// 	const newDate = date
// 	const expectedMonth = newDate.getMonth()
// 	const time = newDate.setFullYear(newDate.getFullYear() + amount)
// 	return expectedMonth === 1 && newDate.getMonth() === 2 ? newDate.setDate(0) : time
// }

// export const getFormattedDate = (language: string, date: Date | number, options?: Intl.DateTimeFormatOptions | null | undefined): string => {
// 	let defaultOptions: Intl.DateTimeFormatOptions = {
// 		day: "numeric",
// 		month: "long",
// 		year: "numeric",
// 	}
	
// 	if (options) defaultOptions = options

// 	return new Intl.DateTimeFormat(language, defaultOptions).format(date)
// }

// export const goToPrevNext = (view: Views, date: Date, direction: number): number => {
// 	switch (view) {
// 		case "days":
// 			return addMonths(date, direction)
// 		case "months":
// 			return addYears(date, direction)
// 		case "years":
// 			return addYears(date, direction * 10)
// 		case "decades":
// 			return addYears(date, direction * 100)
// 		default:
// 			return addYears(date, direction * 10)
// 	}
// }

// export const startOfYearPeriod = (date: Date, years: number): number => {
// 	const year = date.getFullYear()
// 	return Math.floor(year / years) * years
// }


export const industries = [
  {
    "sectorId": "11",
    "sectorDescription": "Agriculture, Forestry, Fishing and Hunting",
    "iconUrl": "https://cdn-icons-png.flaticon.com/512/10130/10130599.png"
  },
  {
    "sectorId": "21",
    "sectorDescription": "Mining, Quarrying, and Oil and Gas Extraction",
    "iconUrl": "https://cdn-icons-png.flaticon.com/512/1504/1504044.png"
  },
  {
    "sectorId": "22",
    "sectorDescription": "Utilities",
    "iconUrl": "https://cdn-icons-png.flaticon.com/512/4326/4326609.png"
  },
  {
    "sectorId": "23",
    "sectorDescription": "Construction",
    "iconUrl": "https://cdn-icons-png.flaticon.com/512/12309/12309211.png"
  },
  {
    "sectorId": "31-33",
    "sectorDescription": "Manufacturing",
    "iconUrl": "https://cdn-icons-png.flaticon.com/512/11498/11498163.png"
  },
  {
    "sectorId": "42",
    "sectorDescription": "Wholesale Trade",
    "iconUrl": "https://cdn-icons-png.flaticon.com/512/10103/10103168.png"
  },
  {
    "sectorId": "44-45",
    "sectorDescription": "Retail Trade",
    "iconUrl": "https://cdn-icons-png.flaticon.com/512/11182/11182433.png"
  },
  {
    "sectorId": "48-49",
    "sectorDescription": "Transportation and Warehousing",
    "iconUrl": "https://cdn-icons-png.flaticon.com/512/2821/2821904.png"
  },
  {
    "sectorId": "51",
    "sectorDescription": "Information",
    "iconUrl": "https://cdn-icons-png.flaticon.com/512/665/665049.png"
  },
  {
    "sectorId": "52",
    "sectorDescription": "Finance and Insurance",
    "iconUrl": "https://cdn-icons-png.flaticon.com/512/3188/3188255.png"
  },
  {
    "sectorId": "53",
    "sectorDescription": "Real Estate and Rental and Leasing",
    "iconUrl": "https://cdn-icons-png.flaticon.com/512/10365/10365034.png"
  },
  {
    "sectorId": "54",
    "sectorDescription": "Professional, Scientific, and Technical Services",
    "iconUrl": "https://cdn-icons-png.flaticon.com/512/2355/2355956.png"
  },
  {
    "sectorId": "55",
    "sectorDescription": "Management of Companies and Enterprises",
    "iconUrl": "https://cdn-icons-png.flaticon.com/512/15157/15157342.png"
  },
  {
    "sectorId": "56",
    "sectorDescription": "Administrative and Support and Waste Management and Remediation Services",
    "iconUrl": "https://cdn-icons-png.flaticon.com/512/6335/6335953.png"
  },
  {
    "sectorId": "61",
    "sectorDescription": "Educational Services",
    "iconUrl": "https://cdn-icons-png.flaticon.com/512/3135/3135768.png"
  },
  {
    "sectorId": "62",
    "sectorDescription": "Health Care and Social Assistance",
    "iconUrl": "https://cdn-icons-png.flaticon.com/512/1430/1430484.png"
  },
  {
    "sectorId": "71",
    "sectorDescription": "Arts, Entertainment, and Recreation",
    "iconUrl": "https://cdn-icons-png.flaticon.com/512/2970/2970785.png"
  },
  {
    "sectorId": "72",
    "sectorDescription": "Accommodation and Food Services",
    "iconUrl": "https://cdn-icons-png.flaticon.com/512/1046/1046784.png"
  },
  {
    "sectorId": "81",
    "sectorDescription": "Other Services (except Public Administration)",
    "iconUrl": "https://cdn-icons-png.flaticon.com/512/2921/2921222.png"
  },
  {
    "sectorId": "92",
    "sectorDescription": "Public Administration (not covered in economic census)",
    "iconUrl": "https://cdn-icons-png.flaticon.com/512/17729/17729571.png"
  }
]
