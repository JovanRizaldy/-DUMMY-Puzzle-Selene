

/* ============================= */
/* LOVE ROULETTE - REWARD DATA */
/* ============================= */

const rewards = [
    {
        name: "Miruku",
        rarity: "Common",
        probability: 12,
        emoji: "🥛"
    },
    {
        name: "Cadbury",
        rarity: "Common",
        probability: 12,
        emoji: "🍫"
    },
    {
        name: "Silverqueen",
        rarity: "Common",
        probability: 10,
        emoji: "🍬"
    },
    {
        name: "Matcha",
        rarity: "Common",
        probability: 10,
        emoji: "🍵"
    },
    {
        name: "Nobar Discord",
        rarity: "Rare",
        probability: 10,
        emoji: "🎮"
    },
    {
        name: "Request Cover Lagu",
        rarity: "Rare",
        probability: 10,
        emoji: "🎤"
    },
    {
        name: "Makan Siang Date",
        rarity: "Rare",
        probability: 9,
        emoji: "🍽️"
    },
    {
        name: "Tiket Jemput",
        rarity: "Epic",
        probability: 7,
        emoji: "🚗"
    },
    {
        name: "Nongki Cantik",
        rarity: "Epic",
        probability: 6,
        emoji: "☕"
    },
    {
        name: "Matching Bracelets",
        rarity: "Epic",
        probability: 6,
        emoji: "💍"
    },
    {
        name: "Plushie",
        rarity: "Legend",
        probability: 4,
        emoji: "🧸"
    },
    {
        name: "Mystery Gift Box",
        rarity: "Legend",
        probability: 4,
        emoji: "🎁"
    }
];

/* ============================= */
/* DUMMY TEST TOKENS */
/* ============================= */

localStorage.setItem("DummyGachaTokens", "999");


/* ============================= */
/* GENERATE ROULETTE WHEEL */
/* ============================= */

const rouletteWheel = document.getElementById("roulette-wheel");

const rarityColors = {
    Common: "#A94E91",
    Rare: "#593C79",
    Epic: "#D47BB0",
    Legend: "#E5B85C"
};

function generateRouletteWheel() {

    let currentAngle = 0;

    const gradientSections = [];
    
    rouletteWheel.innerHTML = "";

    rewards.forEach((reward, index) => {

        const sectionAngle = reward.probability * 3.6;

        const nextAngle = currentAngle + sectionAngle;

        const color = rarityColors[reward.rarity];

        // Generate wheel color section
        gradientSections.push(
            `${color} ${currentAngle}deg ${nextAngle}deg`
        );

        // Generate section marker
        const marker = document.createElement("div");

        marker.classList.add("wheel-marker");

        marker.textContent = reward.emoji;

        const middleAngle = currentAngle + sectionAngle / 2;

        marker.style.transform = `
            translate(-50%, -50%)
            rotate(${middleAngle}deg)
            translateY(-105px)
            rotate(${-middleAngle}deg)
        `;

        rouletteWheel.appendChild(marker);

        currentAngle = nextAngle;

    });

    rouletteWheel.style.background = `
        conic-gradient(
            ${gradientSections.join(", ")}
        )
    `;
}

// Generate wheel on page load
generateRouletteWheel();


/* ============================= */
/* LOVE ROULETTE - SPIN SYSTEM */
/* ============================= */

const spinButton = document.getElementById("spin-button");

let currentRotation = 0;
let isSpinning = false;

// Select a reward based on its probability
function selectRandomReward() {

    const randomNumber = Math.random() * 100;

    let accumulatedProbability = 0;

    for (const reward of rewards) {

        accumulatedProbability += reward.probability;

        if (randomNumber < accumulatedProbability) {
            return reward;
        }

    }

    return rewards[rewards.length - 1];
}


// Spin the roulette wheel
function spinRoulette() {

    if (isSpinning) return;

    isSpinning = true;
    spinButton.disabled = true;

    // Select the winning reward
    const winningReward = selectRandomReward();

    // Find its position on the wheel
    let currentAngle = 0;

    for (const reward of rewards) {

        const sectionAngle = reward.probability * 3.6;

        if (reward === winningReward) {

            const middleAngle = currentAngle + sectionAngle / 2;

            // Calculate the rotation needed to point at this reward
            const adjustment =
                (360 - middleAngle - (currentRotation % 360) + 360) % 360;

            // Add five complete rotations
            currentRotation += (5 * 360) + adjustment;

            break;
        }

        currentAngle += sectionAngle;

    }

    // Animate the wheel
    rouletteWheel.style.transition =
        "transform 5s cubic-bezier(0.15, 0.85, 0.15, 1)";

    rouletteWheel.style.transform =
        `rotate(${currentRotation}deg)`;

    // Wait until the wheel stops
    rouletteWheel.addEventListener("transitionend", function handleSpinEnd(event) {

        if (event.propertyName !== "transform") return;

        rouletteWheel.removeEventListener("transitionend", handleSpinEnd);

        isSpinning = false;
        spinButton.disabled = false;

        // Display reward popup
        const rewardPopup = document.getElementById("reward-popup");
        const rewardEmoji = document.getElementById("reward-emoji");
        const rewardName = document.getElementById("reward-name");
        const rewardRarity = document.getElementById("reward-rarity");

        rewardEmoji.textContent = winningReward.emoji;
        rewardName.textContent = winningReward.name;
        rewardRarity.textContent = winningReward.rarity;

        // Apply rarity-specific styling
        rewardRarity.className = "";

        switch (winningReward.rarity) {

            case "Common":
                rewardRarity.classList.add("rarity-common");
                break;

            case "Rare":
                rewardRarity.classList.add("rarity-rare");
                break;

            case "Epic":
                rewardRarity.classList.add("rarity-epic");
                break;

            case "Legend":
                rewardRarity.classList.add("rarity-legend");
                break;

        }

        rewardPopup.classList.remove("hidden");

    });

}


// Spin button interaction
spinButton.addEventListener("click", spinRoulette);

/* ============================= */
/* CLOSE REWARD POPUP */
/* ============================= */

const rewardCloseButton = document.getElementById("reward-close-button");
const rewardPopup = document.getElementById("reward-popup");

rewardCloseButton.addEventListener("click", () => {
    rewardPopup.classList.add("hidden");
});