
import {getTodayKey, isFutureDate, parseDateKey, shiftMonth, toMonthKey} from "./dates.js";

import {getVisibleMonth, setVisibleMonth, setMonthEntries, setMoods, setSelectedDate, saveEntryInState, getSelectedDate, hasEntry} from "./state.js";

import { renderWeekdayRow, renderMonthHeader, renderCalendar} from "./calendar.js";

import { getElement } from "./dom.js";

import { fetchMoods, fetchMonthEntries, createEntry, updateEntry } from "./api.js";

import { renderMonthSummary} from "./summary.js";

import { openEntryDrawer, bindEntryDrawer, renderMoodOptions, setSaving, closeEntryDrawer} from "./entry-drawer.js";


const handleDayClick = (dateKey) => {
    if (isFutureDate(dateKey)){
        return 
    }
    setSelectedDate(dateKey)
    openEntryDrawer(dateKey)
}

const handleTodayClick = () => {

    const todayKey = getTodayKey()

    const {year, monthIndex} = parseDateKey(todayKey)

    setVisibleMonth(year, monthIndex)
    setMonthEntries([])
    renderApp()

    loadVisibleMonth()
    handleDayClick(todayKey)
}

const renderApp = () => {

    renderMonthHeader()
    renderCalendar(handleDayClick)
    renderMonthSummary();
    renderMoodOptions()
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
    bindEntryDrawer(handleEntrySubmit)

    getElement("#today-button").addEventListener("click", handleTodayClick)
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

const handleEntrySubmit = async (values) => {

    const dateKey = getSelectedDate()
    setSaving(true)

    try {
        let entry 
        if(hasEntry(dateKey)){
            entry = await updateEntry(dateKey, values.mood, values.note)
        } else{
            entry = await createEntry(dateKey, values.mood, values.note)
        }
        saveEntryInState(entry)
        renderApp()
        closeEntryDrawer()
    } catch (error) {
        console.log(error)
    } finally {
        setSaving(false)
    }
}

const init = () => {
    bindEvents()
    renderWeekdayRow()
    renderApp()
    loadInitialData()
}



init()

