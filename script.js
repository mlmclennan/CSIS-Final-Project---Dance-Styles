// Array containing dance facts
const danceFacts = [
    "Hip Hop originated in the Bronx, New York during the 1970s.",
    "Ballet dancers can spend years developing pointe technique.",
    "Contemporary dance combines elements from multiple dance styles.",
    "Professional dancers often train several hours every day.",
    "Dance improves balance, coordination, and flexibility."
];

// Select page elements
const button = document.querySelector("#fact-button");
const result = document.querySelector("#fact-result");
console.log(button);
console.log(result);

// Returns a random dance fact
function showRandomFact() {
    const randomIndex = Math.floor(Math.random() * danceFacts.length);

    if (randomIndex === 0) {
        result.textContent =
            "Featured Fact: " + danceFacts[randomIndex];
    } else {
        result.textContent = danceFacts[randomIndex];
    }
}
button.addEventListener("click", showRandomFact);