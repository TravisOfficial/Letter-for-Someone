
/* ==========================================
   PERSONALIZE YOUR CONFESSION HERE
========================================== */

const recipient = "Rai";
const sender = "— someone who thinks of you";

const confession = `I've been wanting to tell you something for a little while, and I finally found the courage to put it into words.

Somewhere along the way, you became someone I look forward to talking to. The little conversations, the laughs, and simply having you around started to mean more to me than I expected.

I don't want to make things complicated or put you on the spot. I just wanted to be honest with you: I like you.

You don't owe me a particular answer. I just hope this little letter makes you smile. Whatever you feel, I'll respect it.`;

const musicFile = "Hiwaga.mp3";


/* ==========================================
   WEBSITE FUNCTIONS
========================================== */

const envelope = document.getElementById("envelope");
const story = document.getElementById("story");
const message = document.getElementById("message");
const signoff = document.getElementById("signoff");
const audio = document.getElementById("audio");

let hasOpened = false;

document.getElementById("recipientName").textContent = recipient;


function confetti() {

    const marks = ["♡", "✦", "✧", "·"];

    for (let i = 0; i < 28; i++) {

        setTimeout(() => {

            const el = document.createElement("span");

            el.className = "spark";

            el.textContent =
                marks[Math.floor(Math.random() * marks.length)];

            el.style.left =
                (5 + Math.random() * 90) + "vw";

            el.style.top =
                (40 + Math.random() * 55) + "vh";

            el.style.fontSize =
                (12 + Math.random() * 13) + "px";

            document.body.appendChild(el);

            setTimeout(() => el.remove(), 2900);

        }, i * 55);
    }
}


function typeText(text, target, speed, complete) {

    let i = 0;

    function step() {

        if (i < text.length) {

            target.textContent += text.charAt(i++);

            setTimeout(
                step,
                text.charAt(i - 1) === "\n" ? 260 : speed
            );

        } else if (complete) {

            complete();

        }
    }

    step();
}


function openLetter() {

    if (hasOpened) return;

    hasOpened = true;

    envelope.classList.add("opened");

    document.getElementById("tapText").textContent =
        "A little something, just for you";

    confetti();

    audio.src = musicFile;

    audio.play()
        .then(() => {
            document.getElementById("audioPill")
                .classList.add("show");
        })
        .catch(() => {

            document.getElementById("audioPill")
                .classList.add("show");

            document.getElementById("trackName")
                .textContent = "Tap play for music";

        });


    setTimeout(() => {

        story.classList.add("visible");

        setTimeout(() => {
            story.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }, 250);


        setTimeout(() => {

            typeText(confession, message, 31, () => {

                typeText(sender, signoff, 55, () => {

                    setTimeout(() => {
                        document.getElementById("gallery")
                            .classList.add("show");
                    }, 650);

                    setTimeout(() => {
                        document.getElementById("closing")
                            .classList.add("show");
                    }, 1250);

                    setTimeout(() => {
                        document.getElementById("answerArea")
                            .classList.add("show");
                    }, 2300);

                    confetti();

                });

            });

        }, 850);

    }, 850);
}


/* ENVELOPE */

envelope.addEventListener("click", openLetter);


/* MUSIC PLAYER */

document.getElementById("audioToggle")
    .addEventListener("click", () => {

        const button = document.getElementById("audioToggle");

        if (audio.paused) {

            audio.play()
                .then(() => button.textContent = "Ⅱ")
                .catch(() => {});

        } else {

            audio.pause();
            button.textContent = "▶";

        }
    });


/* FINAL SURPRISE */

document.getElementById("surpriseButton")
    .addEventListener("click", () => {

        document.getElementById("lastSurprise")
            .classList.add("show");

        document.getElementById("surpriseButton")
            .textContent = "A little reminder ♡";

        confetti();

    });


/* RESPONSE BUTTONS */

document.querySelectorAll(".answer")
    .forEach(button => {

        button.addEventListener("click", () => {

            document.getElementById("answerResult")
                .textContent = button.dataset.answer;

            document.querySelectorAll(".answer")
                .forEach(b => {
                    b.style.opacity =
                        b === button ? "1" : ".45";
                });

        });

    });
