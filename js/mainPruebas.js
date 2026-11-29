
import {padNumber, toDateKey, toMonthKey, parseDateKey, getTodayKey, getDaysInMonth, getFirstWeekdayOffset, shiftMonth, isToday, isFutureDate, isCurrentMonth, formatMonthTitle, formatLongDate } from "./dates.js";

// console.log(padNumber(8))

// console.log(toDateKey(2026, 10, 2))

// console.log(toMonthKey(2026, 10))

// console.log(parseDateKey("2026-11-02"))

// console.log(getTodayKey())

// console.log(getDaysInMonth(2026, 1))

// console.log(getFirstWeekdayOffset(2026, 11))

// console.log(shiftMonth(2026, 10, 1)); 

// console.log(isToday(getTodayKey()))

// console.log(isFutureDate(getTodayKey))

// console.log(isCurrentMonth(2026, 11))

// console.log(formatMonthTitle(2026, 11))

// console.log(formatLongDate("2026-11-02"));  

import { getVisibleMonth, setVisibleMonth, getMoods, setMoods, getMoodByValue, setMonthEntries, getEntry, hasEntry, saveEntryInState, getAllEntries, getSelectedDate, setSelectedDate} from "./state.js";

getVisibleMonth();

setVisibleMonth()

console.log(getMoods())

setMoods([{
    value: 1, label: "Rough", emoji: "😞" 
}]);

console.log(getMoods())

setMoods([
  { value: 1, label: "Rough", emoji: "😞" },
  { value: 4, label: "Good", emoji: "🙂" },
]);
console.log(getMoodByValue(4));  
console.log(getMoodByValue(9));   

setMonthEntries([
  { date: "2026-11-01", mood: 3, note: "" },
  { date: "2026-11-02", mood: 4, note: "Long walk" }
]);
console.log(getEntry("2026-11-02"));  
console.log(getEntry("2026-11-05")); 

console.log(hasEntry("2026-11-02"));   
console.log(hasEntry("2026-11-05"));   

setMonthEntries([{ date: "2026-11-01", mood: 3, note: "" }]);

saveEntryInState({ date: "2026-11-02", mood: 4, note: "Long walk" });
console.log(getEntry("2026-11-02").mood);   
console.log(getEntry("2026-11-01").mood);   

saveEntryInState({ date: "2026-11-02", mood: 5, note: "Long walk, and pizza" });
console.log(getEntry("2026-11-02").mood); 

setMonthEntries([
  { date: "2026-11-01", mood: 3, note: "" },
  { date: "2026-11-02", mood: 4, note: "Long walk" },
]);
console.log(getAllEntries());   

console.log(getSelectedDate())

setSelectedDate("2026-11-02")
console.log(getSelectedDate())


import { getElement, createElement, clearElement, setVisible } from "./dom.js";

console.log(getElement("#calendar-grid"))

console.log(createElement("button", "day"));
console.log(createElement("div", ""))

let box = createElement("div", "box", "Hi", createElement("span", "", "there"));
console.log(box);       
clearElement(box);
console.log(box);       

box = createElement("div", "box");
setVisible(box, false);
console.log(box.hidden);  
setVisible(box, true);
console.log(box.hidden);   

import { renderWeekdayRow, renderMonthHeader, renderCalendar} from "./calendar.js";

renderWeekdayRow()
renderMonthHeader()
renderCalendar((key) => console.log("click en", key));
