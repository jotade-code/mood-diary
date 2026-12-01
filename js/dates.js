

export const padNumber = (number) => {
    return String(number).padStart(2, "0") //convierte en texto y padStart lo mide y agrega el 0 adelante 
}
//motivo: la API entiende las fechas con dos digitos no uno 

export const toDateKey = (year, monthIndex, day) => { //recibe tres numeros 

   const monthText = padNumber(monthIndex + 1) // JS cuenta los meses desde 0 se suma 1 porque la API cuenta desde 1 

    const dayText = padNumber(day)

    return `${year}-${monthText}-${dayText}`
}
//motivo: es el nombre de cada dia en toda la app

export const toMonthKey = (year, monthIndex) => {

    const monthText = padNumber(monthIndex + 1)

    return `${year}-${monthText}`
}
//motivo: la API pide los datos de un mes entero sin el dia 

export const parseDateKey = (dateKey) => {  
  
    const list = dateKey.split("-") //corta los guiones y devuelve una lista 

    const year = Number(list[0])
    const monthIndex = Number(list[1])- 1 
    const day = Number(list[2])

    return {year: year, monthIndex: monthIndex, day: day } // lo devuelve como un objeto 
}

export const getTodayKey = () => { //no reecibe nada porque la fecha de hoy ya la sabe el ordenador

    const today = new Date() // new Date sin recibir nada significa ahora mismo 

    const year = today.getFullYear()

    const month = today.getMonth()

    const day = today.getDate()

    return toDateKey(year, month, day)
}

export const getDaysInMonth = (year, monthIndex) =>{

    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate() //pide el dia 0 del mes siguiente que js lo convieerte en el ultimo del mes actual

    return daysInMonth // devuelve 28 29 30 31
}
//motivo: para saber cuantas casillas dibujar 

export const getFirstWeekdayOffset = (year, monthIndex) => {

    const dayOne = new Date(year, monthIndex, 1).getDay() //crea el dia 1 de ese mes y dice en que dia de la semana cae con getDays, se pone 1 porque js cuenta el domingo como 0 y el lunes como 1

    const firstWeekdayOffset = (dayOne + 6) % 7 //ESTA OPERACION NO LA HE ENTENDIDO MUY BIEN

    return firstWeekdayOffset
}

export const shiftMonth = (year, monthIndex, step) => {

    let newMonthIndex = monthIndex + step //suma el step al mes 

    if(newMonthIndex > 11){ //si se pasa de 11
        newMonthIndex = 0 // vuelve a enero
        year = year + 1 // y sube el año
    } else if(newMonthIndex < 0){ // si baja de 0
        newMonthIndex = 11 //pasa a diciembre
        year = year - 1 // y baja el año 
    }

    return {year: year, monthIndex: newMonthIndex}// NO ME QUEDA MUY CLARO PORQUE LOS CONVERTIMOS EN OBJETO
}
//motivo: flechas del calendario

export const isToday = (dateKey) => {

    const dateIsToday = dateKey === getTodayKey()//compara si hoy es el dia de hoy

    return dateIsToday
}
//motivo: poner el day--today al dia de hoy 

export const isFutureDate = (dateKey) => {

    const dateIsFutureDate = dateKey > getTodayKey() //compara si el dia de hoy es menor que, por eso era necesario el padNUmber porque ala agergar el 0 adelante puede comparar que 09 es menor que 10, porque si no estuviero 9 seria mayor que 10

    return dateIsFutureDate
}
//motivo: apagar los dias futuros y no poder agregar nada

export const isCurrentMonth = (year, monthIndex) => {

    const today = new Date()//fecha actual

    const currentyear = today.getFullYear() //saca el año

    const currentMonthIndex = today.getMonth() //saca el mes 

    return(currentyear === year) && (currentMonthIndex === monthIndex) //compara con los que llegan 
}
//motivo: apagar la flecha siguiente del proximo mes

export const formatMonthTitle = (year, monthIndex) => {

   const monthTitle = new Date(year, monthIndex, 1)

   return monthTitle.toLocaleDateString("en-GB", {month: "long", year: "numeric"})//NO ME QUEDA MUY CLARO 
}
//es el titulo arriba del calendario

export const formatLongDate = (dateKey) => {

    const longDateObject = parseDateKey(dateKey) //separa las clavers

    const longDate = new Date(longDateObject.year, longDateObject.monthIndex, longDateObject.day) //crea la fecha con esos datos 

   return longDate.toLocaleDateString("en-GB", {weekday: "long", day: "numeric", month: "long", year: "numeric"}) // lo pone en el formaro que queremos, en este caso "long" es el formato texto y "numeric" numerico 
}
