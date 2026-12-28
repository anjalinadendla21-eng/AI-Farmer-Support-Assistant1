
function registerFarmer() {
    let name = document.getElementById("farmerName").value;
    let village = document.getElementById("village").value;
    let crop = document.getElementById("cropName").value;

    if (name === "" || village === "" || crop === "") {
        alert("Please fill all details");
    } else {
        document.getElementById("registerResult").innerHTML =
            "Welcome " + name + "! Registration completed successfully.";
    }
}

function showCrop() {
    let crop = document.getElementById("cropSelect").value;

    let details = {
        rice: "Rice needs suitable water management and regular field monitoring.",
        wheat: "Wheat grows well in suitable cool conditions and well-drained soil.",
        cotton: "Cotton requires proper irrigation and regular pest monitoring.",
        maize: "Maize needs good sunlight, suitable soil and timely watering."
    };

    document.getElementById("cropResult").innerHTML =
        details[crop] || "Please select a crop.";
}

function answerQuestion() {
    let question = document.getElementById("question").value;

    let answers = {
        water: "Use water efficiently. Drip irrigation and proper scheduling can help reduce water waste.",
        organic: "Organic farming uses natural manure and biological methods to support crop growth.",
        pest: "Monitor crops regularly and seek local agricultural expert advice for pest management."
    };

    document.getElementById("answerResult").innerHTML =
        answers[question] || "Please select a question.";
}

function showWeather() {
    let weather = document.getElementById("weatherSelect").value;

    let advice = {
        sunny: "Check soil moisture and provide water when needed.",
        rainy: "Ensure proper field drainage and avoid unnecessary irrigation.",
        cloudy: "Monitor crop conditions and check local weather updates."
    };

    document.getElementById("weatherResult").innerHTML =
        advice[weather] || "Please select weather.";
}

function showScheme() {
    let scheme = document.getElementById("schemeSelect").value;

    let details = {
        pmkisan: "PM-KISAN is a government income support scheme for eligible farmer families.",
        insurance: "PM Fasal Bima Yojana provides crop insurance support to eligible farmers.",
        credit: "Kisan Credit Card helps eligible farmers access credit for agricultural needs."
    };

    document.getElementById("schemeResult").innerHTML =
        details[scheme] || "Please select a scheme.";
}

async function askAI() {
    const question = document.getElementById("aiQuestion").value.trim();
    const output = document.getElementById("aiAnswer");

    if (question === "") {
        output.textContent = "Please enter your question.";
        return;
    }

    output.textContent = "AI is thinking...";

    try {
        const response = await fetch("http://localhost:8081/ask", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
           body: JSON.stringify({
    question: question,
    language: document.getElementById("aiLanguage").value
})
        });

        const data = await response.json();
        output.textContent = data.answer || "No answer received.";

    } catch (error) {
        output.textContent =
            "Connection failed! Check Java backend and Ollama.";
    }
}
