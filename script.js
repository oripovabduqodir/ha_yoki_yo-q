const messages = [
    "Ishonchingiz komilmi?",
    "Rostdan ham ishonchingiz komilmi??",
    "Aniqmi?",
    "Iltimos, o'ylab ko'ring...",
    "Yana bir bor o'ylab ko'ring!",
    "Agar yo'q desangiz, juda xafa bo'laman...",
    "Juda-juda xafa bo'laman...",
    "Juda juda juda xafa bo'laman...",
    "Yaxshi mayli, so'rashni to'xtataman...",
    "Hazillashdim, iltimos ha deb ayting! ❤️"
];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.5}px`;
}

function handleYesClick() {
    window.location.href = "yes_page.html";
}