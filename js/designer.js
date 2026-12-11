
const baseFood = document.getElementById("baseFood");
const sauce = document.getElementById("sauce");
const extras = document.querySelectorAll(".extra");

const totalPrice = document.getElementById("totalPrice");
const foodName = document.getElementById("foodName");
const foodImage = document.getElementById("foodImage");

const addToCart = document.getElementById("addToCart");

// Food details
const foodData = {
    "Burger": {
        price: 149,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800"
    },
    "Pizza": {
        price: 249,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800"
    },
    "Biryani": {
        price: 199,
        image: "https://antera.com.au/assets/images/dishes/chicken_biryani.jpg" 
    },
    "French Fries": {
        price: 99,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800"
    },
    "Noodles": {
        price: 119,
        image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Ce_grayscale%2Cc_fit/FOOD_CATALOG/IMAGES/CMS/2026/2/8/84ae7dc7-882d-437f-80dd-df6ba7e0dcdd_e5fada9e-a284-4061-bca8-3c548958df78.jpg"
    },
    "Momos": {
        price: 99,
        image: "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?w=800"
    },
    "Ice Cream": {
        price: 69,
        image: "https://cdn.sanity.io/images/lcslabsc/production/5f4667deba5ecb9b6b59f3356ff5f6c90184459b-5464x3902.jpg?auto=format&fit=clip&q=75&w=2048"
    },
    "Healthy Bowl": {
        price: 129,
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=700"
    },
    "Falooda": {
        price: 149,
        image:"https://www.akshayglobalcuisine.com/images/falooda.png"
    }
};

// Get previously selected food
const savedFood = localStorage.getItem("selectedFood");

if (savedFood && foodData[savedFood]) {
    baseFood.value = savedFood;
}

// Calculate total price
function calculatePrice() {

    let total = foodData[baseFood.value].price;

    extras.forEach((item) => {
        if (item.checked) {
            total += Number(item.value);
        }
    });

    total += Number(sauce.value);

    totalPrice.textContent = "₹" + total;

    foodName.textContent = baseFood.value;

    foodImage.src = foodData[baseFood.value].image;
}

// Listen for changes
baseFood.addEventListener("change", calculatePrice);

sauce.addEventListener("change", calculatePrice);

extras.forEach((item) => {
    item.addEventListener("change", calculatePrice);
});

// Add to cart
addToCart.addEventListener("click", function () {

    let toppings = [];

    extras.forEach((item) => {
        if (item.checked) {
            toppings.push(item.parentElement.textContent.trim());
        }
    });

    const order = {
        food: baseFood.value,
        toppings: toppings,
        sauce: sauce.options[sauce.selectedIndex].text,
        price: Number(totalPrice.textContent.replace("₹", "")),
        quantity: 1
    };

    let cart = JSON.parse(localStorage.getItem("dineCart")) || [];

    cart.push(order);

    localStorage.setItem("dineCart", JSON.stringify(cart));

    localStorage.setItem("selectedFood", baseFood.value);

    alert("🎉 Your meal has been added to your feast!");

});

// Initial calculation
calculatePrice();
