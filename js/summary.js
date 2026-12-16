import { getAllEntries } from "./state.js"
import { getElement } from "./dom.js"

export const calculateMonthSummary = (entries) => {

    const count = entries.length
    if (count === 0) {
        return { count: 0, average: null }
    }
    const totalMood = entries.reduce((total, entry) => total + entry.mood, 0)

    const average = totalMood / count
    return { count: count, average: average }
}

export const renderMonthSummary = () => {

    const { count, average } = calculateMonthSummary(getAllEntries())

    const monthSummary = getElement("#month-summary")
    if (count === 0) {
        monthSummary.textContent = "No entries yet this month"
    } else {
        monthSummary.textContent = `${count} entries · Average ${average.toFixed(1)}`
    }
}

