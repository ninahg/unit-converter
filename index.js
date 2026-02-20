/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const inputEl = document.getElementById("input")
const convertBtn = document.getElementById("convert-btn")
const lengthEl = document.getElementById("length-el")
const volumeEl = document.getElementById("volume-el")
const massEl = document.getElementById("mass-el")

function pluralize (value, singular, plural) {
    return Math.abs(value) === 1 ? singular : plural
}

// const meterToFeet = 3.281
// const literToGallon = 0.264
// const kilogramToPound = 2.204

const units = {
    length: {singular: "meter", plural: "meters", inverseSingular: "foot", inversePlural: "feet", rate: 3.281 },
    volume: {singular: "liter", plural: "liters", inverseSingular: "gallon", inversePlural: "gallons", rate: 0.264},
    mass: {singular: "kilogram", plural: "kilograms", inverseSingular: "pound", inversePlural: "pounds", rate: 2.204}
    }

function formatConversion (value, unit) {
    const converted = value * unit.rate
    const inverseConverted = value / unit.rate
    
    const forward = `${value} ${pluralize(value, unit.singular, unit.plural)} = ${converted.toFixed(3)} ${pluralize(converted, unit.inverseSingular, unit.inversePlural)}`
    const backward = `${value} ${pluralize(value, unit.inverseSingular, unit.inversePlural)} = ${converted.toFixed(3)} ${pluralize(inverseConverted, unit.singular, unit.plural)}`
    
    return `${forward} | ${backward}`
} 

convertBtn.addEventListener("click", function(){
    const baseValue = Number(inputEl.value)
    if (isNaN(baseValue)) return
    
    lengthEl.textContent = formatConversion(baseValue, units.length)
    
    volumeEl.textContent =  formatConversion(baseValue, units.volume)

    massEl.textContent = formatConversion(baseValue, units.mass)
})