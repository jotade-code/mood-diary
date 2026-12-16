let visibleYear = new Date().getFullYear()

let visibleMonth = new Date().getMonth()

let allMoods = []


const entriesMap = new Map()

let selectedDateKey = null

// --------------------- los animos ---------------------------------

export const getVisibleMonth = () => {
    return { year: visibleYear, monthIndex: visibleMonth }
}

export const setVisibleMonth = (year, monthIndex) => {
    visibleYear = year;
    visibleMonth = monthIndex;
}

export const getMoods = () => {
    return allMoods
}

export const setMoods = (moods) => {
    allMoods = moods
}


export const getMoodByValue = (value) => {
    return allMoods.find((mood) =>
        mood.value === value
    )
}

// -------------------------------- las entradas --------------------------------

export const setMonthEntries = (entries) => {
    entriesMap.clear()
    entries.forEach((entry) =>
        entriesMap.set(entry.date, entry)
    )
}

export const getEntry = (dateKey) => {
    return entriesMap.get(dateKey)
}

export const hasEntry = (dateKey) => {
    return entriesMap.has(dateKey)
}

export const saveEntryInState = (entry) => {
    entriesMap.set(entry.date, entry)
}

export const getAllEntries = () => {
    return [...entriesMap.values()]
}


//------------------------ dia elegido ------------------

export const getSelectedDate = () => {
    return selectedDateKey
}

export const setSelectedDate = (dateKey) => {
    selectedDateKey = dateKey
}

