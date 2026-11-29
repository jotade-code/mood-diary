
import {isFutureDate, shiftMonth} from "./dates.js";

import {getVisibleMonth, setVisibleMonth, setMonthEntries} from "./state.js";

import { renderWeekdayRow, renderMonthHeader, renderCalendar} from "./calendar.js";
import { getElement } from "./dom.js";

import { updateEntry } from "./api.js";

const entry = await updateEntry("2026-11-29", 5, "Cambiada desde mi app");
console.log(entry);

const handleDayClick = (dateKey) => {
    if (isFutureDate(dateKey)){
        return 
    }
    console.log(`click en ${dateKey}`)
}


const renderApp = () => {

    renderMonthHeader()
    renderCalendar(handleDayClick)
}

const handlePreviousMonthClick = () => {
    const {year, monthIndex} = getVisibleMonth()

    const previousMonth = shiftMonth(year, monthIndex, -1)

    setVisibleMonth(previousMonth.year, previousMonth.monthIndex)
    setMonthEntries([])
    renderApp()
}

const handleNextMonthClick = () => {
    const {year, monthIndex} = getVisibleMonth()

    const previousMonth = shiftMonth(year, monthIndex, 1)

    setVisibleMonth(previousMonth.year, previousMonth.monthIndex)
    setMonthEntries([])
    renderApp() 
}

const bindEvents = () => {

    getElement("#previous-month").addEventListener("click", handlePreviousMonthClick)
    getElement("#next-month").addEventListener("click", handleNextMonthClick)

}

const init = () => {
    bindEvents()
    renderWeekdayRow()
    renderApp()
}



init()

