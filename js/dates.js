

export const padNumber = (number) => {
    return String(number).padStart(2, "0")
}


export const toDateKey = (year, monthIndex, day) => {

    const monthText = padNumber(monthIndex + 1)

    const dayText = padNumber(day)

    return `${year}-${monthText}-${dayText}`
}


export const toMonthKey = (year, monthIndex) => {

    const monthText = padNumber(monthIndex + 1)

    return `${year}-${monthText}`
}


export const parseDateKey = (dateKey) => {

    const list = dateKey.split("-")

    const year = Number(list[0])
    const monthIndex = Number(list[1]) - 1
    const day = Number(list[2])

    return { year: year, monthIndex: monthIndex, day: day }
}

export const getTodayKey = () => {

    const today = new Date()

    const year = today.getFullYear()

    const month = today.getMonth()

    const day = today.getDate()

    return toDateKey(year, month, day)
}

export const getDaysInMonth = (year, monthIndex) => {

    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate()

    return daysInMonth
}


export const getFirstWeekdayOffset = (year, monthIndex) => {

    const dayOne = new Date(year, monthIndex, 1).getDay()

    const firstWeekdayOffset = (dayOne + 6) % 7

    return firstWeekdayOffset
}

export const shiftMonth = (year, monthIndex, step) => {

    let newMonthIndex = monthIndex + step

    if (newMonthIndex > 11) {
        newMonthIndex = 0
        year = year + 1
    } else if (newMonthIndex < 0) {
        newMonthIndex = 11
        year = year - 1
    }

    return { year: year, monthIndex: newMonthIndex }
}


export const isToday = (dateKey) => {

    const dateIsToday = dateKey === getTodayKey()
    return dateIsToday
}

export const isFutureDate = (dateKey) => {

    const dateIsFutureDate = dateKey > getTodayKey()
    return dateIsFutureDate
}


export const isCurrentMonth = (year, monthIndex) => {

    const today = new Date()

    const currentyear = today.getFullYear()

    const currentMonthIndex = today.getMonth()

    return (currentyear === year) && (currentMonthIndex === monthIndex)
}


export const formatMonthTitle = (year, monthIndex) => {

    const monthTitle = new Date(year, monthIndex, 1)

    return monthTitle.toLocaleDateString("en-GB", { month: "long", year: "numeric" })
}


export const formatLongDate = (dateKey) => {

    const longDateObject = parseDateKey(dateKey)

    const longDate = new Date(longDateObject.year, longDateObject.monthIndex, longDateObject.day)

    return longDate.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
}
