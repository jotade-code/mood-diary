
import { getTodayKey, isFutureDate, parseDateKey, shiftMonth, toMonthKey } from "./dates.js";
import { getVisibleMonth, setVisibleMonth, setMonthEntries, setMoods, setSelectedDate, saveEntryInState, getSelectedDate, hasEntry } from "./state.js";
import { renderWeekdayRow, renderMonthHeader, renderCalendar } from "./calendar.js";
import { getElement } from "./dom.js";
import { fetchMoods, fetchMonthEntries, createEntry, updateEntry } from "./api.js";
import { renderMonthSummary } from "./summary.js";
import { openEntryDrawer, bindEntryDrawer, renderMoodOptions, setSaving, closeEntryDrawer, showFormErrors } from "./entry-drawer.js";
import { getErrorMessage, setLoading, showErrorBanner, hideErrorBanner, showToast } from "./feedback.js";


let latestRequestId = 0

const handleDayClick = (dateKey) => {
    if (isFutureDate(dateKey)) {
        return
    }
    setSelectedDate(dateKey)
    openEntryDrawer(dateKey)
}

const handleTodayClick = () => {

    const todayKey = getTodayKey()

    const { year, monthIndex } = parseDateKey(todayKey)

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
    const { year, monthIndex } = getVisibleMonth()

    const previousMonth = shiftMonth(year, monthIndex, -1)

    setVisibleMonth(previousMonth.year, previousMonth.monthIndex)
    setMonthEntries([])
    renderApp()
    loadVisibleMonth()
}

const handleNextMonthClick = () => {
    const { year, monthIndex } = getVisibleMonth()

    const nextMonth = shiftMonth(year, monthIndex, 1)

    setVisibleMonth(nextMonth.year, nextMonth.monthIndex)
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

    const { year, monthIndex } = getVisibleMonth()
    const monthKey = toMonthKey(year, monthIndex)

    hideErrorBanner() // esconde un aviso viejo
    setLoading(true) // enciende la carga

    try {
        const [moods, entries] = await Promise.all([fetchMoods(), fetchMonthEntries(monthKey)])
        setMoods(moods)
        setMonthEntries(entries)
        renderApp()
    } catch (error) {
        showErrorBanner(getErrorMessage(error), loadInitialData)
    } finally {
        setLoading(false)
    }

}

const loadVisibleMonth = async () => {

    latestRequestId = latestRequestId + 1
    const myRequestId = latestRequestId

    const { year, monthIndex } = getVisibleMonth()
    const monthKey = toMonthKey(year, monthIndex)

    hideErrorBanner()
    setLoading(true)

    try {
        const entries = await fetchMonthEntries(monthKey)
        if (myRequestId !== latestRequestId) {
            return
        }
        setMonthEntries(entries)
        renderApp()
    } catch (error) {
        showErrorBanner(getErrorMessage(error), loadVisibleMonth)
        return
    } finally {
        if (myRequestId === latestRequestId) {
            setLoading(false)
        }
    }

}

const handleEntrySubmit = async (values) => {

    const dateKey = getSelectedDate()
    setSaving(true)

    try {
        let entry
        if (hasEntry(dateKey)) {
            entry = await updateEntry(dateKey, values.mood, values.note)
        } else { // si no POST 
            entry = await createEntry(dateKey, values.mood, values.note)
        }
        saveEntryInState(entry)
        renderApp()
        closeEntryDrawer()
        showToast("Entry saved")
    } catch (error) {
        showFormErrors([getErrorMessage(error)])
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

