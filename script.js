
const temperature = document.getElementById("temperature");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");

const convertBtn = document.getElementById("convertBtn");
const result = document.getElementById("result");

const form = document.getElementById("converterForm");

// Check all fields
function checkFields() {

    const temp = temperature.value.trim();
    const from = fromUnit.value;
    const to = toUnit.value;

    convertBtn.disabled = !(
        temp !== "" &&
        Number.isFinite(Number(temp)) &&
        from !== "" &&
        to !== ""
    );
}

// Enable button when fields are filled
temperature.addEventListener("input", checkFields);

fromUnit.addEventListener("change", checkFields);

toUnit.addEventListener("change", checkFields);


// Convert temperature to Celsius first
function toCelsius(value, unit) {

    if (unit === "Celsius") {
        return value;
    }

    if (unit === "Fahrenheit") {
        return (value - 32) * 5 / 9;
    }

    if (unit === "Kelvin") {
        return value - 273.15;
    }

}


// Convert Celsius to selected unit
function fromCelsius(value, unit) {

    if (unit === "Celsius") {
        return value;
    }

    if (unit === "Fahrenheit") {
        return (value * 9 / 5) + 32;
    }

    if (unit === "Kelvin") {
        return value + 273.15;
    }

}


// Convert Button
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const inputTemp = Number(temperature.value);

    const from = fromUnit.value;
    const to = toUnit.value;

    // Convert to Celsius
    const celsius = toCelsius(inputTemp, from);

    // Convert to selected unit
    const convertedTemp = fromCelsius(celsius, to);

    // Check valid temperature
    if (
        !Number.isFinite(convertedTemp) ||
        (from === "Celsius" && inputTemp < -273.15) ||
        (from === "Fahrenheit" && inputTemp < -459.67) ||
        (from === "Kelvin" && inputTemp < 0)
    ) {
        result.style.color = "red";
        result.textContent = "Please enter a valid temperature!";
        return;
    }

    // Show result
    result.style.color = "#27934b";

    result.textContent =
        `${inputTemp} ${from} is ${convertedTemp.toFixed(2)} ${to}`;

});
