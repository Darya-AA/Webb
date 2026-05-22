
import { roundFiveDigits } from "./helpers.js";

const firstSelect = document.querySelector("[data-first-select]");
const secondSelect = document.querySelector("[data-second-select]");

const swapBtn = document.querySelector("[data-swap-btn]");
const comparsionInfo = document.querySelector("[data-comparsion-info]");

const firstInput = document.querySelector("[data-first-input]");
const secondInput = document.querySelector("[data-second-input]");

const BASE_URL = "https://open.er-api.com/v6/latest";
const FIRST_DEFAULT_CURR = "USD";
const SECOND_DEFAULT_CURR = "RUB";

let rates = {};

firstSelect.addEventListener("change", () => updateExchangeRates());
secondSelect.addEventListener("change", () => renderInfo());

swapBtn.addEventListener("click", () => {
    const temp = firstSelect.value;
    firstSelect.value = secondSelect.value;
    secondSelect.value = temp;
    updateExchangeRates ();
})

firstInput.addEventListener("input", () => {
    secondInput.value = roundFiveDigits(firstInput.value * rates[secondSelect.value]);
})

secondInput.addEventListener("input", () => {
     firstInput.value = roundFiveDigits(secondInput.value / rates[secondSelect.value]);
})

const updateExchangeRates = async () => {
    try {
        const response = await fetch(`${BASE_URL}/${firstSelect.value}`);
        const data = await response.json();
        rates = data.rates;
        renderInfo();
    }catch (error) {
        console.error(error.message);
    }
}

const renderInfo = () => {
    comparsionInfo.textContent = `1 ${firstSelect.value} = ${rates[secondSelect.value]} ${secondSelect.value}`
    firstInput.value = rates[firstSelect.value];
    secondInput.value = rates[secondSelect.value];
}

const populateSelects = () => {
    for (const curr of Object.keys(rates))    {
        firstSelect.innerHTML += `
            <option value="${curr}"
            ${curr === FIRST_DEFAULT_CURR ? "selected" : ""}>
            ${curr}</option>`

        secondSelect.innerHTML += `
            <option value="${curr}"
            ${curr === SECOND_DEFAULT_CURR ? "selected" : ""}>
            ${curr}</option>`
    }
}

const getInitialRates = async () => {
    try {
        const response = await fetch (`${BASE_URL}/${FIRST_DEFAULT_CURR}`);
        const data = await response.json();
        rates = data.rates;
        populateSelects ();
        renderInfo ();
    }catch (error) {
        console.error(error.massage);
    }
}
getInitialRates ();
