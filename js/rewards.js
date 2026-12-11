
/* =========================================
   DINE DESIGNER - AUTOMATIC ROYAL REWARDS
========================================= */

const $ = (id) => document.getElementById(id);

const orderStage = $("orderStage");
const spinStage = $("spinStage");
const paymentStage = $("paymentStage");
const scratchStage = $("scratchStage");

const spinWheel = $("spinWheel");
const spinStatus = $("spinStatus");
const giftResult = $("giftResult");
const giftName = $("giftName");

const cashButton = $("cashButton");
const qrButton = $("qrButton");
const qrArea = $("qrArea");
const qrProcessing = $("qrProcessing");
const paymentWait = $("paymentWait");

const successPopup = $("successPopup");
const celebrationLayer = $("celebrationLayer");

const scratchCanvas = $("scratchCanvas");
const scratchPrize = $("scratchPrize");


/* =========================================
   1. GET ORDER TOTAL FROM LOCAL STORAGE
========================================= */

let cart = [];

try {
    cart = JSON.parse(localStorage.getItem("dineCart")) || [];
} catch (error) {
    cart = [];
}

const totalAmount = cart.reduce((sum, item) => {
    const price = parseFloat(
        String(item.price || 0).replace(/[^\d.]/g, "")
    ) || 0;

    const quantity = Number(item.quantity) || 1;

    return sum + (price * quantity);
}, 0);

$("orderTotal").textContent = "₹" + totalAmount.toFixed(2);
$("paymentTotal").textContent = "₹" + totalAmount.toFixed(2);


/* =========================================
   2. AUTOMATIC STAGE CONTROL
========================================= */

spinStage.style.display = "none";
paymentStage.style.display = "none";
scratchStage.style.display = "none";

function moveToStage(stage) {
    stage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


/* =========================================
   3. CONFETTI + FEATHER POPPERS
========================================= */

function launchCelebration() {

    const colors = [
        "#f6d889",
        "#ffffff",
        "#c58bdf",
        "#e9a6c9",
        "#b78a45",
        "#a9d7d0",
        "#f2c45c"
    ];

    // Colourful paper poppers
    for (let i = 0; i < 150; i++) {

        const piece = document.createElement("span");

        piece.className = "confetti-piece";

        piece.style.left = Math.random() * 100 + "%";
        piece.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.setProperty(
            "--duration",
            (2.5 + Math.random() * 3) + "s"
        );

        piece.style.setProperty(
            "--delay",
            (Math.random() * 0.8) + "s"
        );

        piece.style.setProperty(
            "--rotation",
            Math.random() * 360 + "deg"
        );

        piece.style.setProperty(
            "--drift",
            (Math.random() * 300 - 150) + "px"
        );

        celebrationLayer.appendChild(piece);

        setTimeout(() => piece.remove(), 6500);
    }

    // Floating golden feathers
    for (let i = 0; i < 18; i++) {

        const feather = document.createElement("span");

        feather.className = "confetti-piece feather-piece";
        feather.textContent = "🪶";

        feather.style.left = Math.random() * 100 + "%";

        feather.style.setProperty(
            "--duration",
            (3 + Math.random() * 3) + "s"
        );

        feather.style.setProperty(
            "--delay",
            (Math.random() * 0.7) + "s"
        );

        feather.style.setProperty(
            "--drift",
            (Math.random() * 250 - 125) + "px"
        );

        celebrationLayer.appendChild(feather);

        setTimeout(() => feather.remove(), 7000);
    }
}


/* =========================================
   4. AUTOMATIC SPIN WHEEL
========================================= */

const gifts = [
    "Free Ice Cream 🍨",
    "Free Mocktail 🥤",
    "Free Dessert 🍰",
    "10% Discount 🎁",
    "Free French Fries 🍟",
    "Surprise Gift ✨",
    "Free Cupcake 🧁",
    "Complimentary Gift 🎀"
];

let wheelRotation = 0;

function startAutomaticSpin() {

    spinStage.style.display = "block";

    moveToStage(spinStage);

    spinStatus.textContent = "Your lucky wheel is spinning...";

    const winningIndex = Math.floor(Math.random() * gifts.length);

    // Wheel has 8 equal sections of 45 degrees.
    const winningAngle = (360 - winningIndex * 45) % 360;

    const extraRounds = 360 * 7;

    wheelRotation += extraRounds + winningAngle;

    spinWheel.style.transform =
        `rotate(${wheelRotation}deg)`;

    setTimeout(() => {

        const selectedGift = gifts[winningIndex];

        giftName.textContent = selectedGift;

        giftResult.classList.add("show");

        spinStatus.textContent = "Congratulations! Your gift is unlocked.";

        launchCelebration();

        // Automatically move to payment after showing the gift.
        setTimeout(() => {
            paymentStage.style.display = "block";
            moveToStage(paymentStage);
        }, 4500);

    }, 5700);
}


/* =========================================
   5. AUTOMATIC PAYMENT FLOW
========================================= */

let paymentCompleted = false;

cashButton.addEventListener("click", () => {

    if (paymentCompleted) return;

    cashButton.disabled = true;
    qrButton.disabled = true;

    paymentWait.textContent = "Cash payment is being confirmed...";

    setTimeout(() => {
        completePayment("Cash");
    }, 1800);

});


qrButton.addEventListener("click", () => {

    if (paymentCompleted) return;

    cashButton.disabled = true;
    qrButton.disabled = true;

    qrArea.classList.add("show");

    qrProcessing.textContent =
        "Demo QR selected. Simulating payment...";

    paymentWait.textContent =
        "Please wait while your demo payment is processed.";

    // Demo-only automatic confirmation.
    setTimeout(() => {
        completePayment("QR Scan");
    }, 4000);

});


/* =========================================
   6. PAYMENT SUCCESS + POPPERS
========================================= */

function completePayment(method) {

    if (paymentCompleted) return;

    paymentCompleted = true;

    paymentWait.textContent =
        method + " payment received successfully!";

    successPopup.classList.add("show");

    launchCelebration();

    // No Continue button. Scratch card appears automatically.
    setTimeout(() => {

        successPopup.classList.remove("show");

        scratchStage.style.display = "block";

        prepareScratchCard();

        moveToStage(scratchStage);

    }, 3500);

}


/* =========================================
   7. PREPARE SCRATCH CARD
========================================= */

const scratchGifts = [
    "Chocolate Brownie 🍫",
    "Vanilla Ice Cream 🍨",
    "Free Mocktail 🥤",
    "French Fries 🍟",
    "Delicious Cupcake 🧁",
    "10% Discount 🎁",
    "Special Dessert 🍰"
];

let scratchReady = false;

function prepareScratchCard() {

    if (scratchReady) return;

    scratchReady = true;

    const prize =
        scratchGifts[Math.floor(Math.random() * scratchGifts.length)];

    scratchPrize.textContent = prize;

    createScratchSurface();
}


/* =========================================
   8. GOLDEN SCRATCH SURFACE
========================================= */

const ctx = scratchCanvas.getContext("2d");

let isScratching = false;
let scratchUnlocked = false;

function createScratchSurface() {

    const rect = scratchCanvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    scratchCanvas.width = Math.round(rect.width * dpr);
    scratchCanvas.height = Math.round(rect.height * dpr);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const gradient = ctx.createLinearGradient(
        0, 0, rect.width, rect.height
    );

    gradient.addColorStop(0, "#fff0bd");
    gradient.addColorStop(0.2, "#bd8735");
    gradient.addColorStop(0.45, "#f8df9a");
    gradient.addColorStop(0.7, "#a36d2b");
    gradient.addColorStop(1, "#f4d889");

    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Scratch card lettering
    ctx.textAlign = "center";
    ctx.fillStyle = "#54351c";

    ctx.font = "600 21px Cinzel";
    ctx.fillText(
        "SCRATCH TO REVEAL",
        rect.width / 2,
        rect.height / 2 - 5
    );

    ctx.font = "11px Poppins";
    ctx.fillText(
        "✧ YOUR GOLDEN SURPRISE ✧",
        rect.width / 2,
        rect.height / 2 + 23
    );

    scratchUnlocked = false;
}


/* =========================================
   9. SCRATCH INTERACTION
========================================= */

function scratchPosition(event) {

    const rect = scratchCanvas.getBoundingClientRect();

    return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top
    };
}

function scratchAt(event) {

    if (!isScratching || scratchUnlocked || !scratchReady) {
        return;
    }

    const point = scratchPosition(event);

    ctx.globalCompositeOperation = "destination-out";

    ctx.beginPath();

    ctx.arc(
        point.x,
        point.y,
        24,
        0,
        Math.PI * 2
    );

    ctx.fill();

    checkScratchProgress();
}


function checkScratchProgress() {

    if (scratchUnlocked) return;

    const width = scratchCanvas.width;
    const height = scratchCanvas.height;

    const pixels = ctx.getImageData(
        0, 0, width, height
    ).data;

    let transparent = 0;
    let total = 0;

    // Check a sample of pixels for better performance.
    for (let i = 3; i < pixels.length; i += 32) {

        total++;

        if (pixels[i] < 20) {
            transparent++;
        }
    }

    const percentage = transparent / total;

    if (percentage > 0.38) {

        scratchUnlocked = true;

        ctx.clearRect(
            0,
            0,
            scratchCanvas.width,
            scratchCanvas.height
        );

        launchCelebration();
    }
}


scratchCanvas.addEventListener("pointerdown", (event) => {

    if (!scratchReady || scratchUnlocked) return;

    isScratching = true;

    scratchCanvas.setPointerCapture(event.pointerId);

    scratchAt(event);

});

scratchCanvas.addEventListener("pointermove", scratchAt);

scratchCanvas.addEventListener("pointerup", () => {
    isScratching = false;
});

scratchCanvas.addEventListener("pointercancel", () => {
    isScratching = false;
});


/* =========================================
   10. START THE EXPERIENCE AUTOMATICALLY
========================================= */

window.addEventListener("load", () => {

    // Show order first, then automatically move to the wheel.
    setTimeout(() => {
        startAutomaticSpin();
    }, 1800);

});
