
import {isFutureDate, shiftMonth, toMonthKey} from "./dates.js";

import {getVisibleMonth, setVisibleMonth, setMonthEntries, setMoods} from "./state.js";

import { renderWeekdayRow, renderMonthHeader, renderCalendar} from "./calendar.js";

import { getElement } from "./dom.js";

import { fetchMoods, fetchMonthEntries } from "./api.js";

import { renderMonthSummary} from "./summary.js";




const handleDayClick = (dateKey) => {
    if (isFutureDate(dateKey)){
        return 
    }
    console.log(`click en ${dateKey}`)
}


const renderApp = () => {

    renderMonthHeader()
    renderCalendar(handleDayClick)
    renderMonthSummary();
}

const handlePreviousMonthClick = () => {
    const {year, monthIndex} = getVisibleMonth()

    const previousMonth = shiftMonth(year, monthIndex, -1)

    setVisibleMonth(previousMonth.year, previousMonth.monthIndex)
    setMonthEntries([])
    renderApp()
    loadVisibleMonth()
}

const handleNextMonthClick = () => {
    const {year, monthIndex} = getVisibleMonth()

    const previousMonth = shiftMonth(year, monthIndex, 1)

    setVisibleMonth(previousMonth.year, previousMonth.monthIndex)
    setMonthEntries([])
    renderApp()
    loadVisibleMonth()
}

const bindEvents = () => {

    getElement("#previous-month").addEventListener("click", handlePreviousMonthClick)
    getElement("#next-month").addEventListener("click", handleNextMonthClick)

}

const loadInitialData = async () => {

    const {year, monthIndex} = getVisibleMonth()
    const monthKey = toMonthKey(year, monthIndex)

    const [moods, entries] = await Promise.all([fetchMoods(), fetchMonthEntries(monthKey)])
    setMoods(moods)
    setMonthEntries(entries)
    renderApp()
}

const loadVisibleMonth = async () => {
    const {year, monthIndex} = getVisibleMonth()
    const monthKey = toMonthKey(year, monthIndex)
    const entries = await fetchMonthEntries(monthKey)
    setMonthEntries(entries)
    renderApp()
}


const init = () => {
    bindEvents()
    renderWeekdayRow()
    renderApp()
    loadInitialData()
}



init()

