/* ================================= */
/* CONFESSION SETTINGS                */
/* ================================= */

/*
    EDIT THESE IF YOU WANT 😎
*/

const confessionSettings = {

    // Change the main confession here
    message: `
    `,

    // Change this ending
    ending:
        "— GABBYYYY"

};


/* ================================= */
/* ELEMENTS                          */
/* ================================= */

const screens = document.querySelectorAll(".screen");

const startBtn = document.getElementById("startBtn");

const progressBar = document.getElementById("progressBar");
const percentage = document.getElementById("percentage");

const loadingTitle = document.getElementById("loadingTitle");
const loadingText = document.getElementById("loadingText");
const loadingEmoji = document.getElementById("loadingEmoji");

const readyYes = document.getElementById("readyYes");
const readyNo = document.getElementById("readyNo");

const promiseYes = document.getElementById("promiseYes");
const promiseNo = document.getElementById("promiseNo");

const confessBtn = document.getElementById("confessBtn");

const restartBtn = document.getElementById("restartBtn");

const questionReaction =
    document.getElementById("questionReaction");

const promiseReaction =
    document.getElementById("promiseReaction");

const confessionText =
    document.getElementById("confessionText");

const letterEnding =
    document.querySelector(".letter-ending");

const heartsContainer =
    document.getElementById("hearts-container");


/* ================================= */
/* SCREEN SWITCHER                   */
/* ================================= */

function showScreen(screenId) {

    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    const target =
        document.getElementById(screenId);

    if (target) {
        target.classList.add("active");
    }
}


/* ================================= */
/* START BUTTON                      */
/* ================================= */

startBtn.addEventListener("click", () => {

    showScreen("loadingScreen");

    startLoading();

});


/* ================================= */
/* FAKE LOADING                      */
/* ================================= */

function startLoading() {

    let progress = 0;

    const loadingMessages = [
        {
            percent: 10,
            title: "Just wait...",
            text: "Please wait while I gather enough bravery.",
            emoji: "🧠"
        },

        {
            percent: 25,
            title: "A little longer...",
            text: "This is getting suspicious...",
            emoji: "🤔"
        },

        {
            percent: 40,
            title: "Panicking...",
            text: "AAAAAAAAAAAAA",
            emoji: "😰"
        },

        {
            percent: 55,
            title: "Reconsidering life choices...",
            text: "Maybe I should just disappear instead...",
            emoji: "👻"
        },

        {
            percent: 70,
            title: "Accepting my fate...",
            text: "There is no escape now.",
            emoji: "💀"
        },

        {
            percent: 85,
            title: "Deep breath...",
            text: "...",
            emoji: "😮"
        },

        {
            percent: 100,
            title: "THIS IS PANSIT!",
            text: "",
            emoji: "🤪"
        }
    ];

    /*
        Slower loading:
        100 progress points × 100ms = roughly 10 seconds.
    */

    const interval = setInterval(() => {

        progress += 1;

        progressBar.style.width =
            `${progress}%`;

        percentage.textContent =
            `${progress}%`;

        /*
            Find the current message.
            It stays on screen long enough
            for her to actually read it.
        */

        let currentMessage =
            loadingMessages.find(
                item => progress <= item.percent
            );

        if (currentMessage) {

            loadingTitle.textContent =
                currentMessage.title;

            loadingText.textContent =
                currentMessage.text;

            loadingEmoji.textContent =
                currentMessage.emoji;
        }

        if (progress >= 100) {

            clearInterval(interval);

            /*
                Give the final message
                another moment before moving on.
            */

            setTimeout(() => {
                showScreen("questionScreen");
            }, 1800);
        }

    }, 150);
}


/* ================================= */
/* QUESTION 1                        */
/* ================================= */

readyYes.addEventListener("click", () => {

    questionReaction.textContent =
        "Excellent. You have chosen courage. 😎";

    setTimeout(() => {
        showScreen("question3Screen");
    }, 900);

});


/* ================================= */
/* QUESTION 1 - NO                   */
/* ================================= */

readyNo.addEventListener("click", () => {

    const messages = [
        "Too late. 😭",
        "Unfortunately, I already started.",
        "Nice try.",
        "The confession department has already opened.",
        "You cannot escape destiny.",
        "That button is decorative. 💀"
    ];

    const randomMessage =
        messages[
            Math.floor(
                Math.random() * messages.length
            )
        ];

    questionReaction.textContent =
        randomMessage;

    shakeElement(readyNo);

});


/* ================================= */
/* CONFESSION                        */
/* ================================= */

confessBtn.addEventListener("click", () => {

    confessionText.innerHTML =
        confessionSettings.message;

    letterEnding.textContent =
        confessionSettings.ending;

    showScreen("confessionScreen");

    launchConfetti();

    createHeartBurst();

});


/* ================================= */
/* RESTART                            */
/* ================================= */

restartBtn.addEventListener("click", () => {

    progressBar.style.width = "0%";

    percentage.textContent = "0%";

    questionReaction.textContent = "";

    promiseReaction.textContent = "";

    showScreen("startScreen");

});


/* ================================= */
/* SHAKE ELEMENT                     */
/* ================================= */

function shakeElement(element) {

    element.animate(
        [
            {
                transform: "translateX(0)"
            },

            {
                transform: "translateX(-8px)"
            },

            {
                transform: "translateX(8px)"
            },

            {
                transform: "translateX(-6px)"
            },

            {
                transform: "translateX(6px)"
            },

            {
                transform: "translateX(0)"
            }
        ],
        {
            duration: 400
        }
    );
}


/* ================================= */
/* FLOATING HEARTS                   */
/* ================================= */

const heartTypes = [
    "❤️",
    "💕",
    "💗",
    "💖",
    "💘",
    "💓",
    "💞"
];

function createFloatingHeart() {

    const heart =
        document.createElement("div");

    heart.classList.add("floating-heart");

    heart.textContent =
        heartTypes[
            Math.floor(
                Math.random() * heartTypes.length
            )
        ];

    heart.style.left =
        `${Math.random() * 100}%`;

    heart.style.fontSize =
        `${12 + Math.random() * 20}px`;

    heart.style.animationDuration =
        `${5 + Math.random() * 6}s`;

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 11000);
}


/* Create hearts periodically */

setInterval(() => {

    createFloatingHeart();

}, 900);


/* ================================= */
/* HEART BURST                       */
/* ================================= */

function createHeartBurst() {

    for (let i = 0; i < 20; i++) {

        setTimeout(() => {

            const heart =
                document.createElement("div");

            heart.classList.add("floating-heart");

            heart.textContent =
                heartTypes[
                    Math.floor(
                        Math.random() * heartTypes.length
                    )
                ];

            heart.style.left =
                `${45 + (Math.random() * 10)}%`;

            heart.style.bottom =
                `${40 + Math.random() * 10}%`;

            heart.style.fontSize =
                `${18 + Math.random() * 25}px`;

            heart.style.animationDuration =
                `${2 + Math.random() * 2}s`;

            heartsContainer.appendChild(heart);

            setTimeout(() => {
                heart.remove();
            }, 5000);

        }, i * 80);

    }
}


/* ================================= */
/* CONFETTI                          */
/* ================================= */

function launchConfetti() {

    const colors = [
        "#ec5d91",
        "#ff9dbc",
        "#ffd166",
        "#7dd3fc",
        "#a7f3d0",
        "#c4b5fd"
    ];

    for (let i = 0; i < 120; i++) {

        const piece =
            document.createElement("div");

        piece.classList.add("confetti-piece");

        piece.style.left =
            `${Math.random() * 100}%`;

        piece.style.background =
            colors[
                Math.floor(
                    Math.random() * colors.length
                )
            ];

        piece.style.width =
            `${5 + Math.random() * 8}px`;

        piece.style.height =
            `${5 + Math.random() * 12}px`;

        piece.style.animationDuration =
            `${2 + Math.random() * 3}s`;

        piece.style.animationDelay =
            `${Math.random() * 1.5}s`;

        document.body.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 5000);
    }
}