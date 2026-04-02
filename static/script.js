// 🌦️ Weather API + 🤖 Prediction (ALL-IN-ONE)

const API_KEY = "6ed282267dd8c570d5105c4928e5746b";

// Run everything after page loads
window.onload = function () {

    // 🔹 1. Fetch Weather Data
    async function getWeather() {
        try {
            const city = "Ahmedabad";

            const response = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
            );

            const data = await response.json();

            // Autofill temperature & humidity
            document.getElementById("temperature").value = data.main.temp;
            document.getElementById("humidity").value = data.main.humidity;

        } catch (error) {
            console.log("Weather Error:", error);
        }
    }

    // Call weather function
    getWeather();


    // 🔹 2. Handle Form Submit (Prediction)
    document.getElementById("cropForm").addEventListener("submit", async function (e) {
        e.preventDefault();

        const data = {
            N: document.getElementById("N").value,
            P: document.getElementById("P").value,
            K: document.getElementById("K").value,
            temperature: document.getElementById("temperature").value,
            humidity: document.getElementById("humidity").value,
            ph: document.getElementById("ph").value,
            rainfall: document.getElementById("rainfall").value
        };

        try {
            const response = await fetch("/predict", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            document.getElementById("result").innerText =
                "🌾 Recommended Crop: " + result.result;

        } catch (error) {
            console.log("Prediction Error:", error);
        }
    });

};