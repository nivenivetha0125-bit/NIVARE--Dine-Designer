
// CREATE FLOATING FEATHERS

const featherContainer = document.getElementById("featherContainer");

const featherColors = [
    "#42e8d2",
    "#d58aff",
    "#ffbd59",
    "#ff75ae",
    "#75aaff",
    "#ffffff"
];

const featherSymbols = ["🪶", "✦", "❋"];

for (let i = 0; i < 35; i++) {

    const feather = document.createElement("span");

    feather.classList.add("feather");

    feather.innerText =
        featherSymbols[Math.floor(Math.random() * featherSymbols.length)];

    feather.style.left = Math.random() * 100 + "%";

    feather.style.color =
        featherColors[Math.floor(Math.random() * featherColors.length)];

    feather.style.fontSize = (12 + Math.random() * 17) + "px";

    feather.style.animationDuration = (9 + Math.random() * 13) + "s";

    feather.style.animationDelay = (Math.random() * 15) + "s";

    featherContainer.appendChild(feather);
}


// SELECT FOOD

function selectFood(foodName) {

    localStorage.setItem("selectedFood", foodName);

    window.location.href = "designer.html";

}
