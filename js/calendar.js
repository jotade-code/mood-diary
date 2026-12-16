

import { WEEKDAY_LABELS } from "./config.js"
import { getElement, createElement, clearElement } from "./dom.js"
import { formatMonthTitle, isCurrentMonth, isFutureDate, isToday, parseDateKey, getDaysInMonth, getFirstWeekdayOffset, toDateKey } from "./dates.js"
import { getVisibleMonth, getEntry, getMoodByValue } from "./state.js"


export const renderWeekdayRow = () => {

    const weekdayRow = getElement("#weekday-row")

    clearElement(weekdayRow) // lo vacia (IMPORTANCIA DE VACIAR?)

    const weekdayCells = WEEKDAY_LABELS.map((label) => createElement("span", "weekday", label))

    weekdayRow.append(...weekdayCells)
}


export const renderMonthHeader = () => {

    const { year, monthIndex } = getVisibleMonth()

    const monthTitle = getElement("#month-title")

    monthTitle.textContent = formatMonthTitle(year, monthIndex)

    const nextMonth = getElement("#next-month")

    nextMonth.disabled = isCurrentMonth(year, monthIndex)
}


const getDayClassNames = (dateKey) => {
    const classNames = ["day"]

    if (isFutureDate(dateKey)) {
        classNames.push("day--future")
    } else {
        const entry = getEntry(dateKey)

        if (entry) {
            classNames.push(`day--mood-${entry.mood}`)
        } else {
            classNames.push("day--empty")
        }
    } if (isToday(dateKey)) {
        classNames.push("day--today")
    }

    return classNames
}


const getDayLabel = (dateKey) => {
    const { year, monthIndex, day } = parseDateKey(dateKey)

    const dateText = new Date(year, monthIndex, day).toLocaleDateString("en-GB", { day: "numeric", month: "long" })

    const entry = getEntry(dateKey)
    if (entry) { // si hay entry 
        const mood = getMoodByValue(entry.mood)
        return `${dateText}, mood: ${mood.label}`
    }

    return `${dateText}, no entry`
}


const createEmptyCell = () => {
    return createElement("div", "day-spacer")
}


const createDayCell = (dateKey, dayNumber, onDayClick) => {

    const classNames = getDayClassNames(dateKey)

    const dayCell = createElement("button", "", String(dayNumber))
    dayCell.classList.add(...classNames)

    const entry = getEntry(dateKey)

    if (entry) { //si hay entrada
        const mood = getMoodByValue(entry.mood)
        const emojiSpan = createElement("span", "", mood.emoji)
        dayCell.append(emojiSpan)
    }

    dayCell.setAttribute("aria-label", getDayLabel(dateKey))
    dayCell.setAttribute("data-date", dateKey)

    dayCell.addEventListener("click", () => onDayClick(dateKey))

    return dayCell
}


export const renderCalendar = (onDayClick) => {

    const calendarGrid = getElement("#calendar-grid")

    clearElement(calendarGrid) //lo vacia

    const { year, monthIndex } = getVisibleMonth()

    const emptyCellsCount = getFirstWeekdayOffset(year, monthIndex)

    for (let i = 0; i < emptyCellsCount; i++) {
        calendarGrid.append(createEmptyCell())
    }

    const daysInMonth = getDaysInMonth(year, monthIndex)

    for (let i = 1; i <= daysInMonth; i++) {
        const dateKey = toDateKey(year, monthIndex, i)
        calendarGrid.append(createDayCell(dateKey, i, onDayClick))
    }
}
