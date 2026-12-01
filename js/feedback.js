import { getElement } from "./dom.js";
import { TOAST_DURATION_MS } from "./config.js";

export const setLoading = (isLoading) => {

    const loading = getElement("#loading")
    loading.classList.toggle("is-loading", isLoading)

    const calendarGrid = getElement("#calendar-grid")
    calendarGrid.classList.toggle("is-loading", isLoading)
}



export const getErrorMessage = (error) => {

    if(error.status === 0){
        return `No internet connection. Check it and try again.`
    }
    if(error.status === 401){
        return `Your API key is not valid.`
    }
    if(error.status === 404){
        return `We couldn't find that entry`
    }
    if(error.status === 409){
        return `This entry already exists.`
    }
    if(error.status === 400){
        return `No valid data: ${error.message}.`
    }
    if(error.status >= 500 ){
        return `The server is failing.`
    }

        return `Something went wrong. Please try again.`
}


export const hideErrorBanner = () => {

    const errorBanner = getElement("#error-banner")
    errorBanner.classList.remove("is-visible")
}

export const showErrorBanner = (message, onRetry) => {

    const errorMessage = getElement("#error-message")
    errorMessage.textContent = message

    const errorBanner = getElement("#error-banner")
    errorBanner.classList.add("is-visible")

    const retryButton = getElement("#retry-button")
    retryButton.onclick = () => {
        hideErrorBanner()
        onRetry()}
}

export const showToast = (message) => {

    const toast = getElement("#toast")
    toast.textContent = message
    toast.classList.add("is-visible")

    setTimeout(() => {
        toast.classList.remove("is-visible")
    }, TOAST_DURATION_MS);
}

window.showToast = showToast