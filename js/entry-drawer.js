import { getElement, createElement } from "./dom.js"
import { formatLongDate } from "./dates.js"
import { setSelectedDate, getMoods, getEntry } from "./state.js"
import { clearElement } from "./dom.js"
import { NOTE_MAX_LENGTH } from "./config.js"

export const isDrawerOpen = () => {

    const entryDrawer = getElement("#entry-drawer")

    return entryDrawer.classList.contains("is-open")
}


export const openEntryDrawer = (dateKey) => {

    const drawerTitle = getElement("#drawer-title")
    drawerTitle.textContent = formatLongDate(dateKey)

    const entryDrawer = getElement("#entry-drawer")
    entryDrawer.classList.add("is-open")

    const drawerOverlay = getElement("#drawer-overlay")
    drawerOverlay.classList.add("is-open")

    const noteInput = getElement("#note-input")

    const entry = getEntry(dateKey)
    const selectedMood = entry ? entry.mood : null

    const noteText = entry ? entry.note : ""

    noteInput.value = noteText

    renderMoodOptions(selectedMood)
    updateNoteCounter()
    clearFormErrors()

    const buttonText = entry ? "Update entry" : "Save entry"

    const saveLabel = getElement("#save-label")
    saveLabel.textContent = buttonText

    const saveButton = getElement("#save-button")
    saveButton.setAttribute("data-mode", entry ? "edit" : "add")
}

export const closeEntryDrawer = () => {

    const entryDrawer = getElement("#entry-drawer")
    entryDrawer.classList.remove("is-open")

    const drawerOverlay = getElement("#drawer-overlay")
    drawerOverlay.classList.remove("is-open")
    setSelectedDate(null)

    clearFormErrors()
}

export const bindEntryDrawer = (onSubmit) => {

    const closeDrawer = getElement("#close-drawer")
    closeDrawer.addEventListener("click", () => closeEntryDrawer())

    const drawerOverlay = getElement("#drawer-overlay")
    drawerOverlay.addEventListener("click", () => closeEntryDrawer())

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && isDrawerOpen()) {
            closeEntryDrawer()
        }

        if (event.key === "Enter" && isDrawerOpen()) {
            closeEntryDrawer()
        }
    })

    const noteInput = getElement("#note-input")
    noteInput.addEventListener("input", updateNoteCounter)

    const entryForm = getElement("#entry-form")
    entryForm.addEventListener("submit", (event) => {
        event.preventDefault()
        const values = readFormValues()
        const errors = validateFormValues(values)
        if (errors.length > 0) {
            showFormErrors(errors)
            return //muere
        }

        clearFormErrors()
        onSubmit(values)
    })
}

const createMoodOption = (mood, isSelected) => {

    const button = createElement("button", "", mood.emoji, createElement("span", "", mood.label))

    button.classList.add("mood-selection-button", `choose--mood-${mood.value}`)
    if (isSelected) {
        button.classList.add("mood-selection-button--selected")
    }

    button.addEventListener("click", () => {

        const allButtons = document.querySelectorAll(".mood-selection-button") //PREGUNTAR
        allButtons.forEach((eachButton) => eachButton.classList.remove("mood-selection-button--selected"))

        button.classList.add("mood-selection-button--selected")

    })

    button.setAttribute("type", "button") //PREGUNTAR
    button.setAttribute("aria-label", mood.label)
    button.setAttribute("data-mood", mood.value)

    return button

}

export const renderMoodOptions = (selectedValue) => {

    const moodSelection = getElement(".mood-selection")
    clearElement(moodSelection)

    const moodButtons = getMoods().map((mood) => createMoodOption(mood, mood.value === selectedValue))

    moodSelection.append(...moodButtons)
}

export const updateNoteCounter = () => {

    const noteInput = getElement("#note-input")
    const noteCounter = getElement("#note-counter")

    noteCounter.textContent = `${noteInput.value.length} / ${NOTE_MAX_LENGTH}`
}

export const readFormValues = () => {

    const moodButtonSelected = document.querySelector(".mood-selection-button--selected")

    let mood = null
    if (moodButtonSelected) {
        mood = Number(moodButtonSelected.dataset.mood)
    }

    const note = getElement("#note-input").value.trim()
    return { mood: mood, note: note }
}

export const validateFormValues = (values) => {

    const errors = []

    if (values.mood === null) {
        errors.push("Pick a mood before saving.")
    }

    if (values.note.length > NOTE_MAX_LENGTH) {
        errors.push("The note can't be longer than 500 characters.")
    }

    return errors
}

export const showFormErrors = (messages) => {

    const formErrors = getElement("#form-errors")

    formErrors.textContent = messages.join(" ")
}

export const clearFormErrors = () => {

    const formErrors = getElement("#form-errors")

    formErrors.textContent = ""
}

export const setSaving = (isSaving) => {

    const entryForm = getElement("#entry-form")
    entryForm.classList.toggle("is-saving", isSaving)

    const saveButton = getElement("#save-button")
    saveButton.disabled = isSaving

    const saveSpinner = getElement("#save-spinner")
    saveSpinner.classList.toggle("spinner", isSaving)

    const saveLabel = getElement("#save-label")
    const mode = saveButton.getAttribute("data-mode")
    const idleText = mode === "edit" ? "Update entry" : "Save entry"

    saveLabel.textContent = isSaving ? "Saving…" : idleText
}



