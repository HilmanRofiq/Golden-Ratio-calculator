// Golden Ratio constant
const PHI = (1 + Math.sqrt(5)) / 2;

// DOM Elements
const baseInput = document.getElementById("base-number");
const accuracySlider = document.getElementById("accuracy");
const accuracyLabel = document.getElementById("accuracy-val");
const higherResultsContainer = document.getElementById("higher-results");
const lowerResultsContainer = document.getElementById("lower-results");

function calculateGoldenRatio() {
    const baseValue = parseFloat(baseInput.value);
    const accuracy = parseInt(accuracySlider.value);

    // Update the slider label instantly
    accuracyLabel.textContent = accuracy;

    // Clear previous results
    higherResultsContainer.innerHTML = "";
    lowerResultsContainer.innerHTML = "";

    // Stop execution if the input is empty or invalid
    if (isNaN(baseValue)) return;

    // Generate the first 10 steps
    for (let i = 1; i <= 10; i++) {
        const higherVal = (baseValue * Math.pow(PHI, i)).toFixed(accuracy);
        const lowerVal = (baseValue / Math.pow(PHI, i)).toFixed(accuracy);

        higherResultsContainer.appendChild(createResultItem(higherVal));
        lowerResultsContainer.appendChild(createResultItem(lowerVal));
    }
}

function createResultItem(value) {
    const div = document.createElement("div");
    div.className = "result-item";
    div.textContent = value;
    div.title = "Click to copy";

    // Click-to-copy mechanic
    div.addEventListener("click", () => {
        navigator.clipboard
            .writeText(value)
            .then(() => {
                // Visual feedback
                div.textContent = "Copied!";
                div.style.backgroundColor = "rgba(100, 200, 100, 0.4)";

                // Reset back to the number after 800ms
                setTimeout(() => {
                    div.textContent = value;
                    div.style.backgroundColor = "";
                }, 800);
            })
            .catch(err => {
                console.error("Failed to copy: ", err);
            });
    });

    return div;
}

// Reactive listeners trigger calculations on every keystroke or slider drag
baseInput.addEventListener("input", calculateGoldenRatio);
accuracySlider.addEventListener("input", calculateGoldenRatio);
