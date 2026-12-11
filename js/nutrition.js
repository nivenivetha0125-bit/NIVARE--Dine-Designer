
// =====================================
// DINE DESIGNER - SMART NUTRITION LAB
// USDA FOOD DATA CENTRAL API
// =====================================

const nutritionFood = document.getElementById("nutritionFood");
const analyzeBtn = document.getElementById("analyzeBtn");

const resultFoodName = document.getElementById("resultFoodName");
const calories = document.getElementById("calories");
const protein = document.getElementById("protein");
const carbs = document.getElementById("carbs");
const fat = document.getElementById("fat");
const fiber = document.getElementById("fiber");

const vitaminDetails = document.getElementById("vitaminDetails");
const suggestion = document.getElementById("suggestion");

const foodOne = document.getElementById("foodOne");
const foodTwo = document.getElementById("foodTwo");
const battleBtn = document.getElementById("battleBtn");
const battleResult = document.getElementById("battleResult");


// USDA API configuration
const API_KEY = "DEMO_KEY";

const foodSearchNames = {
    "Burger": "hamburger",
    "Pizza": "cheese pizza",
    "Biryani": "chicken biryani",
    "French Fries": "french fries",
    "Healthy Bowl": "vegetable salad"
};


// Approximate fallback values per serving.
// Used only if API data is unavailable.

const fallbackNutrition = {
    "Burger": {
        calories: 450,
        protein: 25,
        carbs: 40,
        fat: 20,
        fiber: 3,
        vitamins: ["Vitamin B12", "Iron", "Calcium"],
        suggestion: "Add fresh vegetables or a salad to make your meal more balanced."
    },

    "Pizza": {
        calories: 285,
        protein: 12,
        carbs: 36,
        fat: 10,
        fiber: 2,
        vitamins: ["Calcium", "Vitamin A", "Iron"],
        suggestion: "Add vegetables and choose a protein-rich topping for a balanced meal."
    },

    "Biryani": {
        calories: 350,
        protein: 18,
        carbs: 45,
        fat: 12,
        fiber: 2,
        vitamins: ["Iron", "Vitamin B6", "Vitamin B12"],
        suggestion: "Pair biryani with curd and fresh vegetables for a more balanced meal."
    },

    "French Fries": {
        calories: 312,
        protein: 3,
        carbs: 41,
        fat: 15,
        fiber: 3,
        vitamins: ["Potassium", "Vitamin C", "Vitamin B6"],
        suggestion: "Try adding a protein-rich food and fresh vegetables alongside fries."
    },

    "Healthy Bowl": {
        calories: 280,
        protein: 12,
        carbs: 35,
        fat: 9,
        fiber: 8,
        vitamins: ["Vitamin A", "Vitamin C", "Iron", "Potassium"],
        suggestion: "Great choice! Add beans, paneer or tofu if you want more protein."
    }
};


// Get nutrient value from USDA response
function getNutrient(food, nutrientId) {

    const nutrient = food.foodNutrients.find(item =>
        item.nutrientId === nutrientId
    );

    return nutrient ? nutrient.value : null;
}


// Fetch nutrition from USDA API
async function fetchNutrition(foodName) {

    const searchName = foodSearchNames[foodName];

    const url =
        `https://api.nal.usda.gov/fdc/v1/foods/search?query=${encodeURIComponent(searchName)}&pageSize=1&api_key=${API_KEY}`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Nutrition API request failed");
    }

    const data = await response.json();

    if (!data.foods || data.foods.length === 0) {
        throw new Error("Food not found in API");
    }

    const food = data.foods[0];

    return {
        calories: getNutrient(food, 1008),
        protein: getNutrient(food, 1003),
        carbs: getNutrient(food, 1005),
        fat: getNutrient(food, 1004),
        fiber: getNutrient(food, 1079),
        vitaminA: getNutrient(food, 1106),
        vitaminC: getNutrient(food, 1162),
        calcium: getNutrient(food, 1087),
        iron: getNutrient(food, 1089)
    };
}


// Show nutrition details
function displayNutrition(name, data, source) {

    resultFoodName.textContent = name + " Nutrition";

    calories.innerHTML =
        `${Math.round(data.calories ?? 0)} <small>kcal</small>`;

    protein.textContent =
        `${(data.protein ?? 0).toFixed(1)} g`;

    carbs.textContent =
        `${(data.carbs ?? 0).toFixed(1)} g`;

    fat.textContent =
        `${(data.fat ?? 0).toFixed(1)} g`;

    fiber.textContent =
        `${(data.fiber ?? 0).toFixed(1)} g`;

    if (source === "api") {

        const vitamins = [];

        if (data.vitaminA !== null)
            vitamins.push("Vitamin A: " + data.vitaminA.toFixed(1) + " µg");

        if (data.vitaminC !== null)
            vitamins.push("Vitamin C: " + data.vitaminC.toFixed(1) + " mg");

        if (data.calcium !== null)
            vitamins.push("Calcium: " + data.calcium.toFixed(1) + " mg");

        if (data.iron !== null)
            vitamins.push("Iron: " + data.iron.toFixed(1) + " mg");

        vitaminDetails.innerHTML = "";

        if (vitamins.length === 0) {
            vitaminDetails.textContent =
                "Vitamin and mineral data not available for this result.";
        } else {
            vitamins.forEach(item => {
                const tag = document.createElement("span");
                tag.textContent = item;
                vitaminDetails.appendChild(tag);
            });
        }

        suggestion.textContent =
            Number(data.protein ?? 0) < 10
                ? "This food has relatively low protein in the returned serving. Consider adding beans, paneer, eggs or tofu."
                : "This food provides protein. Pair it with vegetables and other food groups for a balanced meal.";

    } else {

        vitaminDetails.innerHTML = "";

        fallbackNutrition[name].vitamins.forEach(item => {
            const tag = document.createElement("span");
            tag.textContent = item;
            vitaminDetails.appendChild(tag);
        });

        suggestion.textContent = fallbackNutrition[name].suggestion;
    }
}


// Analyze selected food
async function analyzeFood() {

    const selected = nutritionFood.value;

    analyzeBtn.disabled = true;
    analyzeBtn.textContent = "ANALYZING...";

    resultFoodName.textContent = "Fetching nutrition data...";
    suggestion.textContent = "Please wait while we analyze your food.";

    try {

        const data = await fetchNutrition(selected);

        displayNutrition(selected, data, "api");

        localStorage.setItem("nutritionFood", selected);

    } catch (error) {

        console.log("USDA API:", error.message);

        displayNutrition(
            selected,
            fallbackNutrition[selected],
            "fallback"
        );

        suggestion.textContent +=
            " (Showing approximate sample values because live API data was unavailable.)";
    }

    analyzeBtn.disabled = false;
    analyzeBtn.textContent = "ANALYZE FOOD ✨";
}


// Food battle comparison
async function startFoodBattle() {

    const first = foodOne.value;
    const second = foodTwo.value;

    if (first === second) {
        battleResult.textContent =
            "Choose two different foods to start your battle!";
        return;
    }

    battleBtn.disabled = true;
    battleBtn.textContent = "COMPARING...";

    try {

        const firstData = await fetchNutrition(first);
        const secondData = await fetchNutrition(second);

        const proteinWinner =
            firstData.protein > secondData.protein ? first : second;

        const calorieWinner =
            firstData.calories < secondData.calories ? first : second;

        battleResult.innerHTML = `
            <h3>⚔️ ${first} VS ${second}</h3>
            <p>${first}: ${firstData.calories ?? 0} kcal | Protein: ${firstData.protein ?? 0} g</p>
            <p>${second}: ${secondData.calories ?? 0} kcal | Protein: ${secondData.protein ?? 0} g</p>
            <p>💪 Higher protein: ${proteinWinner}</p>
            <p>🔥 Lower calories: ${calorieWinner}</p>
        `;

    } catch (error) {

        battleResult.textContent =
            "Live comparison is temporarily unavailable. Please try again.";

    }

    battleBtn.disabled = false;
    battleBtn.textContent = "START FOOD BATTLE ⚡";
}


// Button events
analyzeBtn.addEventListener("click", analyzeFood);

battleBtn.addEventListener("click", startFoodBattle);


// Load previously selected food
const savedNutritionFood =
    localStorage.getItem("nutritionFood") ||
    localStorage.getItem("selectedFood");

if (savedNutritionFood &&
    foodSearchNames[savedNutritionFood]) {

    nutritionFood.value = savedNutritionFood;

}

analyzeFood();
