import { API_BASE_URL, API_KEY} from "./config.js";

const createApiError = (status, code, message) => {

    const error = new Error(message);
    error.status = status
    error.code = code

    return error

}


const request = async (path, options = {}) => { // {}si no llega options usa un objeto vacío 
    const apiUrl = `${API_BASE_URL}${path}`

    let headers = {"x-api-key": API_KEY} //objeto
    
        if(options.body){
            headers["Content-Type"] = "application/json"
        }
    let response 

    try {
        response = await fetch(apiUrl, {...options, headers: headers})
    } catch (error) {
        throw createApiError(0, "NETWORK_ERROR", "Network error")
    }

    if(!response.ok){
        const errorData = await (response.json())
       throw createApiError(response.status, errorData.error.code, errorData.error.message)  
    }

    if(response.status === 204){
        return null
    }

    const data = await (response.json())

    return data
}

export const fetchMoods = async () => {
    const data = await request("/moods")
    return data.moods
}

export const fetchMonthEntries = async (monthKey) => {
    const data = await request(`/entries?month=${monthKey}`)
    return data.entries
}

export const createEntry = async (dateKey, mood, note) => {

    const data = await request("/entries", {method:"POST", body: JSON.stringify({date: dateKey, mood: mood, note: note})})
    return data
}

export const updateEntry = async (dateKey, mood, note) => {

    const data = await request(`/entries/${dateKey}`, {method:"PUT", body: JSON.stringify({mood: mood, note: note})})
    return data
}