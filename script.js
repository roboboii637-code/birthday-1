/* ==========================================
   HEART BACKGROUND
========================================== */

const container = document.getElementById("heart-container");

const rows = 8;
const cols = 7;

for (let r = 0; r < rows; r++) {

    for (let c = 0; c < cols; c++) {

        const heart = document.createElement("div");

        heart.classList.add("heart");

        heart.style.left = `${(c + 0.5) * (100 / cols)}%`;

        heart.style.top = `${(r + 0.5) * (100 / rows)}%`;

        heart.style.animationDelay = `${Math.random() * 2}s`;

        container.appendChild(heart);

    }

}

/* ==========================================
   PAGE REFERENCES
========================================== */

const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const page3 = document.getElementById("page3");
const page4 = document.getElementById("page4");


const yesBtn = document.getElementById("yesBtn");
const cakeBtn = document.getElementById("cakeBtn");

const countdown = document.getElementById("countdown");
const birthday = document.getElementById("birthdayText");

const instruction =document.getElementById("instructionText");
const cutInstruction =document.getElementById("cutInstruction");






/* ==========================================
   CAKE CUT VARIABLES
========================================== */

let canCutCake = false;


/* ==========================================
   
========================================== */
function createBalloons() {

    const container = document.getElementById("balloonContainer");

    container.innerHTML = "";

    const colors = [
        "#ff6b6b",
        "#ffd93d",
        "#6bcb77",
        "#4d96ff",
        "#b983ff",
        "#ff8fab",
        "#7bdff2"
    ];

    const totalBalloons = 12;

    for (let i = 0; i < totalBalloons; i++) {

        setTimeout(() => {

            const balloon = document.createElement("div");
            balloon.className = "balloon";

            balloon.style.left = (5 + Math.random() * 90) + "%";

            balloon.style.background =
                colors[Math.floor(Math.random() * colors.length)];

            balloon.style.setProperty(
                "--stop",
                (25 + Math.random() * 45) + "vh"
            );

            balloon.style.animationDuration =
                (2.5 + Math.random()) + "s";

            balloon.style.transform =
                `scale(${0.85 + Math.random() * 0.35})`;
            

            const ribbon = document.createElement("div");
            ribbon.className = "ribbon";

            const candy = document.createElement("div");
            candy.className = "candy";

            balloon.appendChild(ribbon);
            balloon.appendChild(candy);

            container.appendChild(balloon);

        }, i * 220);

    }

}
/* ==========================================
   PAGE 1 → PAGE 2
========================================== */

yesBtn.addEventListener("click", () => {

    yesBtn.style.transform = "scale(1.08)";

    /* Confetti */

    const duration = 1200;
    const end = Date.now() + duration;

    (function frame() {

        confetti({

            particleCount: 4,

            angle: 60,

            spread: 70,

            origin: { x: 0 }

        });

        confetti({

            particleCount: 4,

            angle: 120,

            spread: 70,

            origin: { x: 1 }

        });

        if (Date.now() < end) {

            requestAnimationFrame(frame);

        }

    })();

    /* Hearts Float */

    document.querySelectorAll(".heart").forEach((heart, index) => {

        setTimeout(() => {

            heart.classList.add("floatHeart");

        }, index * 10);

    });

    /* Move To Page 2 */

    setTimeout(() => {

        page1.classList.remove("show");
        page1.classList.add("hide");

        page2.classList.remove("hide");
        page2.classList.add("show");

    }, 1700);

});

/* ==========================================
   PAGE 2 → PAGE 3
========================================== */

/* ==========================================
   PAGE 2 → PAGE 3
========================================== */

cakeBtn.addEventListener("click", () => {

    /* Change page */

    page2.classList.remove("show");
    page2.classList.add("hide");

    page3.classList.remove("hide");
    page3.classList.add("show");


    /* -----------------------------
       RESET PAGE 3
    ------------------------------ */

    const cake = document.getElementById("cake");

    instruction.style.display = "none";
    instruction.classList.remove("showMessage");

    cutInstruction.style.display = "none";
    cutInstruction.classList.remove("showMessage");

    birthday.style.display = "none";
    birthday.classList.remove("showBirthday");

    countdown.style.display = "none";
    countdown.innerHTML = "";

    cake.classList.remove("showCake");

    const flame = document.querySelector(".flame");
    const smoke = document.querySelector(".smoke");



    //flame.style.display = "none";

    smoke.classList.add("showSmoke");

    document.getElementById("balloonContainer").innerHTML = "";

    

 


    /* -----------------------------
       1. BALLOONS
    ------------------------------ */

    createBalloons();


    /* -----------------------------
       2. CAKE APPEARS
    ------------------------------ */

    setTimeout(() => {

        cake.classList.add("showCake");

    }, 2500);


    /* -----------------------------
       3. BLOW THE CANDLE
    ------------------------------ */

    setTimeout(() => {

        instruction.style.display = "block";

        instruction.classList.add("showMessage");

    }, 3800);


    /* -----------------------------
       4. COUNTDOWN
    ------------------------------ */

    setTimeout(() => {

        instruction.style.display = "none";
        instruction.classList.remove("showMessage");

        countdown.style.display = "block";

        const numbers = ["3", "2", "1"];

        let i = 0;

        function nextNumber() {

            if (i < numbers.length) {

                countdown.innerHTML = numbers[i];

                countdown.classList.remove("zoomIn");

                void countdown.offsetWidth;

                countdown.classList.add("zoomIn");

                i++;

                setTimeout(nextNumber, 1000);

            }

            else {

                countdown.style.display = "none";


                /* Blow candle */

                document.querySelector(".flame").style.display = "none";

                document.querySelector(".smoke").style.opacity = "1";


                /* Show cut instruction */

                setTimeout(() => {

                    cutInstruction.style.display = "block";

                    cutInstruction.classList.add("showMessage");

                    canCutCake = true;

                }, 800);

            }

        }

        nextNumber();

    }, 6000);

});


/* ==========================================
   CUT CAKE
========================================== */

function cutCake() {

    if (!canCutCake) return;

    canCutCake = false;

    // Hide "Now cut the cake" text
    cutInstruction.style.display = "none";
    cutInstruction.classList.remove("showMessage");

    // Move cake slice out
    document
        .querySelector(".cake-slice")
        .classList.add("sliceOut");

    // Wait so the user can enjoy the cut cake
    setTimeout(() => {

        // Pop all balloons
        document
            .querySelectorAll(".balloon")
            .forEach(balloon => {

                balloon.classList.add("pop");

            });

        // Confetti
        confetti({

            particleCount:250,

            spread:140,

            origin:{ y:0.6 }

        });

        // Blur background
        document
            .getElementById("cake")
            .classList.add("blurScene");

        document
            .getElementById("balloonContainer")
            .classList.add("blurScene");

        // Show final birthday message
        birthday.style.display = "block";

        birthday.classList.add("showBirthday");

        setTimeout(() => {

            page3.classList.remove("show");
            page3.classList.add("hide");

            page4.classList.remove("hide");
            page4.classList.add("show");

        },3000);
        
      
    },1500);

}
const cake = document.getElementById("cake");

cake.addEventListener("click", () => {

    cutCake();

});
