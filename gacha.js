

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
