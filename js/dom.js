export const getElement = (selector) => {
    const element= document.querySelector(selector)

    if(element === null){
        throw new Error(`Element not found: ${selector}`);      
    }
    return element
}

export const createElement = (tagName, className, ...children) => {
    const newElement = document.createElement(tagName);

    if (className !== ""){
        newElement.classList.add(className)
    }

    newElement.append(...children)
    return newElement

}

export const clearElement = (element) => {
    element.replaceChildren()
}

export const setVisible = (element, isVisible) => {
    element.hidden = !isVisible
}