// // /* ===========================
// //    Typing Animation
// // =========================== */
// // const typingText = document.getElementById("typingText");
// // const message = "Every love story is beautiful... but ours is my favorite. ❤️";
// // let index = 0;

// // function typeWriter() {
// //     if (typingText && index < message.length) {
// //         typingText.innerHTML += message.charAt(index);
// //         index++;
// //         setTimeout(typeWriter, 70);
// //     }
// // }

// // window.onload = () => {
// //     setTimeout(typeWriter, 1500);
// // };

// // /* ===========================
// //    Floating Hearts
// // =========================== */
// // // HTML-e jodi direct id na thake, tobe body ke container hisebe use korbe crash ekanor jonno
// // const heartsContainer = document.getElementById("hearts") || document.body;

// // function createHeart() {
// //     const heart = document.createElement("div");
// //     heart.innerHTML = "❤";
// //     heart.style.position = "fixed";
// //     heart.style.left = Math.random() * window.innerWidth + "px";
// //     heart.style.bottom = "-30px";
// //     heart.style.fontSize = (15 + Math.random() * 20) + "px";
// //     heart.style.color = "#ff4f81";
// //     heart.style.opacity = Math.random();
// //     heart.style.pointerEvents = "none";
// //     heart.style.zIndex = "999"; // Jate background er upore bheshe thake
// //     heart.style.animation = `floatHeart ${5 + Math.random() * 4}s linear forwards`;

// //     if (heartsContainer) {
// //         heartsContainer.appendChild(heart);
// //     }

// //     setTimeout(() => {
// //         heart.remove();
// //     }, 9000);
// // }

// // setInterval(createHeart, 500);

// // /* ===========================
// //    Add Heart Animation
// // =========================== */
// // const style = document.createElement("style");
// // style.innerHTML = `
// // @keyframes floatHeart {
// //     0% {
// //         transform: translateY(0) scale(.8);
// //         opacity: 0;
// //     }
// //     20% {
// //         opacity: 1;
// //     }
// //     100% {
// //         transform: translateY(-110vh) scale(1.5);
// //         opacity: 0;
// //     }
// // }
// // `;
// // document.head.appendChild(style);

// // /* ===========================
// //    Click Anywhere Effect
// // =========================== */
// // document.addEventListener("click", function () {
// //     const clickText = document.querySelector(".clickText");
// //     if (clickText) {
// //         clickText.innerHTML = "Loading our story... ❤️";
// //     }
// // });

// // /* ===========================
// //    Music Button (Real Play/Pause)
// // =========================== */
// // const musicBtn = document.getElementById("musicBtn");
// // const bgMusic = document.getElementById("bgMusic");

// // if (musicBtn && bgMusic) {
// //     musicBtn.addEventListener("click", () => {
// //         if (bgMusic.paused) {
// //             bgMusic.play().then(() => {
// //                 musicBtn.innerHTML = "⏸️ Pause Music";
// //             }).catch(err => {
// //                 console.log("Audio play blocked: ", err);
// //             });
// //         } else {
// //             bgMusic.pause();
// //             musicBtn.innerHTML = "🎵 Play Music";
// //         }
// //     });
// // }

// // /* ===========================
// //    Continue Button (Updated)
// // =========================== */
// // const continueBtn = document.getElementById("continueBtn");

// // if (continueBtn) {
// //     continueBtn.addEventListener("click", (event) => {
// //         // Jodi index.html-e eta button thake tobe direct redirect hobe
// //         // Jodi dynamic load korte cao tati help korbe
// //         window.location.href = "letter.html";
// //     });
// // }

// // /* ==========================================
// //       Letter Fade Effect
// // ========================================== */
// // document.addEventListener("DOMContentLoaded", () => {
// //     document.body.classList.add("loaded");
// // });



// /* ===========================
//    Typing Animation
// =========================== */
// const typingText = document.getElementById("typingText");
// const message = "Every love story is beautiful... but ours is my favorite. ❤️";
// let index = 0;

// function typeWriter() {
//     if (typingText && index < message.length) {
//         typingText.innerHTML += message.charAt(index);
//         index++;
//         setTimeout(typeWriter, 70);
//     }
// }

// // Window load hobar por typing shuru hobe
// window.addEventListener("load", () => {
//     setTimeout(typeWriter, 1500);
// });

// /* ===========================
//    Floating Hearts
// =========================== */
// const heartsContainer = document.getElementById("hearts") || document.body;

// function createHeart() {
//     const heart = document.createElement("div");
//     heart.innerHTML = "❤";
//     heart.style.position = "fixed";
//     heart.style.left = Math.random() * window.innerWidth + "px";
//     heart.style.bottom = "-30px";
//     heart.style.fontSize = (15 + Math.random() * 20) + "px";
//     heart.style.color = "#ff4f81";
//     heart.style.opacity = Math.random();
//     heart.style.pointerEvents = "none";
//     heart.style.zIndex = "999"; 
//     heart.style.animation = `floatHeart ${5 + Math.random() * 4}s linear forwards`;

//     if (heartsContainer) {
//         heartsContainer.appendChild(heart);
//     }

//     setTimeout(() => {
//         heart.remove();
//     }, 9000);
// }

// setInterval(createHeart, 500);

// /* ===========================
//    Add Heart Animation
// =========================== */
// const style = document.createElement("style");
// style.innerHTML = `
// @keyframes floatHeart {
//     0% {
//         transform: translateY(0) scale(.8);
//         opacity: 0;
//     }
//     20% {
//         opacity: 1;
//     }
//     100% {
//         transform: translateY(-110vh) scale(1.5);
//         opacity: 0;
//     }
// }
// `;
// document.head.appendChild(style);

// /* ===========================
//    Click Anywhere Effect
// =========================== */
// document.addEventListener("click", function () {
//     const clickText = document.querySelector(".clickText");
//     if (clickText) {
//         clickText.innerHTML = "Loading our story... ❤️";
//     }
// });

// /* ===========================
//    Music Button (Fixed & Bulletproof)
// =========================== */
// const musicBtn = document.getElementById("musicBtn");
// const bgMusic = document.getElementById("bgMusic");

// // Browser click context ready rakhbe
// document.body.addEventListener("click", () => {
//     console.log("Audio target ready! ❤️");
// }, { once: true });

// if (musicBtn && bgMusic) {
//     musicBtn.addEventListener("click", (e) => {
//         e.stopPropagation(); // Event clash thik rakhbe
        
//         if (bgMusic.paused) {
//             bgMusic.play().then(() => {
//                 musicBtn.innerHTML = "⏸️ Pause Music";
//             }).catch(err => {
//                 console.log("Audio play blocked: ", err);
//                 alert("Please click anywhere on the page text first, then press Play Music! ❤️");
//             });
//         } else {
//             bgMusic.pause();
//             musicBtn.innerHTML = "🎵 Play Music";
//         }
//     });
// }

// /* ===========================
//    Continue Button
// =========================== */
// const continueBtn = document.getElementById("continueBtn");
// if (continueBtn) {
//     continueBtn.addEventListener("click", (event) => {
//         window.location.href = "letter.html";
//     });
// }

// /* ==========================================
//       Letter Fade Effect
// ========================================== */
// document.addEventListener("DOMContentLoaded", () => {
//     document.body.classList.add("loaded");
// });


/* ===========================
   Typing Animation
=========================== */
const typingText = document.getElementById("typingText");
const message = "Every love story is beautiful... but ours is my favorite. ❤️";
let index = 0;

function typeWriter() {
    if (typingText && index < message.length) {
        typingText.innerHTML += message.charAt(index);
        index++;
        setTimeout(typeWriter, 70);
    }
}

window.addEventListener("load", () => {
    setTimeout(typeWriter, 1500);
});

/* ===========================
   Floating Hearts
=========================== */
const heartsContainer = document.getElementById("hearts") || document.body;

function createHeart() {
    const heart = document.createElement("div");
    heart.innerHTML = "❤";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.bottom = "-30px";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";
    heart.style.color = "#ff4f81";
    heart.style.opacity = Math.random();
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "999"; 
    heart.style.animation = `floatHeart ${5 + Math.random() * 4}s linear forwards`;

    if (heartsContainer) {
        heartsContainer.appendChild(heart);
    }

    setTimeout(() => {
        heart.remove();
    }, 9000);
}

setInterval(createHeart, 500);

/* ===========================
   Add Heart Animation
=========================== */
const style = document.createElement("style");
style.innerHTML = `
@keyframes floatHeart {
    0% {
        transform: translateY(0) scale(.8);
        opacity: 0;
    }
    20% {
        opacity: 1;
    }
    100% {
        transform: translateY(-110vh) scale(1.5);
        opacity: 0;
    }
}
`;
document.head.appendChild(style);

/* ===========================
   Click Anywhere Effect
=========================== */
document.addEventListener("click", function () {
    const clickText = document.querySelector(".clickText");
    if (clickText) {
        clickText.innerHTML = "Loading our story... ❤️";
    }
});

/* ====================================================
   Smart Music Controller (Shorboprothom Globally Sync)
====================================================== */
const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");

if (bgMusic) {
    // 1. Check koro ager page theke gaaner kono state save ache কিনা
    const isPlaying = localStorage.getItem("musicPlaying") === "true";
    const savedTime = localStorage.getItem("musicTime");

    if (savedTime) {
        bgMusic.currentTime = parseFloat(savedTime);
    }

    // 2. Jodi ager page-e gaan chalano thake, automatic play hobe (user click er por bypass hbe)
    if (isPlaying) {
        bgMusic.play().then(() => {
            if (musicBtn) musicBtn.innerHTML = "⏸️ Pause Music";
        }).catch(err => {
            console.log("Auto-play tracking active, waiting for user interactions.");
        });
    }

    // 3. Gaan jeno continuous prothme thike memory-te shomoy save kore rakhe
    setInterval(() => {
        if (!bgMusic.paused) {
            localStorage.setItem("musicTime", bgMusic.currentTime);
            localStorage.setItem("musicPlaying", "true");
        }
    }, 500);
}

// Button click logic 
if (musicBtn && bgMusic) {
    musicBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (bgMusic.paused) {
            bgMusic.play().then(() => {
                musicBtn.innerHTML = "⏸️ Pause Music";
                localStorage.setItem("musicPlaying", "true");
            }).catch(err => {
                alert("Please click anywhere on the page first, then press Play Music! ❤️");
            });
        } else {
            bgMusic.pause();
            musicBtn.innerHTML = "🎵 Play Music";
            localStorage.setItem("musicPlaying", "false");
        }
    });
}

/* ===========================
   Continue Button
=========================== */
const continueBtn = document.getElementById("continueBtn");
if (continueBtn) {
    continueBtn.addEventListener("click", (event) => {
        // Next page-e jabar age shomoy ar state clear kore memory update korbe
        if (bgMusic && !bgMusic.paused) {
            localStorage.setItem("musicTime", bgMusic.currentTime);
            localStorage.setItem("musicPlaying", "true");
        }
        window.location.href = "letter.html";
    });
}

document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("loaded");
});