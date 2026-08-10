const originalText = "Emanuel Comas";

const glitchChars =
    "⧉⟊⩫⌇⠿≡⧖⩶⧬☍⌬⧃⟟⤫⩷⧞⧅𐌠𐌞ᔑ≮⩵⛶⤷⧒⧓⧄⌯⎳⧙𒀭𒈙⩸⌬ᚠᚢᛞ⧗∰";

const el = document.getElementById("glitch-name");

function glitch(text) {
    const index = getRandomIndex(text);
    const char = glitchChars[
        Math.floor(Math.random() * glitchChars.length)
    ];

    return text
        .split("")
        .map((c, i) => (i === index && c !== " " ? char : c))
        .join("");
}

function getRandomIndex(text) {
    let index;

    do {
        index = Math.floor(Math.random() * text.length);
    } while (text[index] === " ");

    return index;
}

function startGlitch() {
    if (!el) {
        return;
    }

    setInterval(() => {
        const glitched = glitch(originalText);

        el.textContent = glitched;

        setTimeout(() => {
            el.textContent = originalText;
        }, 100);

    }, 2000);
}

startGlitch();


// ==========================================
// PROJECTS DECRYPTION
// ==========================================

const decryptionText = document.getElementById("decryptionText");
const wall = document.getElementById("decryptionWall");
const projects = document.getElementById("projectsList");

const chars =
    "ａｌｔＬＡＩＮレイ ﾘﾝｸ ﾈｯﾄ ﾋﾞｯﾄ アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン ゛゜ー〜ヽゝゞ々 ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩ абвгдеёжзийклмнопрстуфхцчшщъыьэюя ЙЦУКЕНГШЩЗХЪФЫВАПРОЛДЖЭЯ ⟋⟍⟐⟑◐◑◒◓◔◕ ̶̷̵̴̧̨̺̇̄́̀̃";

let decryptionInterval = null;
let decryptionIterations = 0;

function startProjectDecryption() {
    if (!decryptionText || !wall || !projects) {
        return;
    }

    decryptionIterations = 0;

    decryptionInterval = setInterval(() => {
        let text = "";

        const finalMessage = I18N.translate(
            "decryption.finalMessage"
        );

        for (let i = 0; i < finalMessage.length; i++) {
            text += Math.random() > 0.5
                ? finalMessage[i]
                : chars[Math.floor(Math.random() * chars.length)];
        }

        decryptionText.textContent = text;

        decryptionIterations++;

        if (decryptionIterations > 25) {
            clearInterval(decryptionInterval);

            decryptionText.textContent = finalMessage;

            setTimeout(() => {
                wall.classList.add("fade-out");

                setTimeout(() => {
                    wall.style.display = "none";
                }, 200);

                projects.classList.remove("d-none");
                projects.classList.add("show");

            }, 1500);
        }

    }, 100);
}

startProjectDecryption();


// ==========================================
// CONTACT DECRYPTION
// ==========================================

const decryptBtn = document.getElementById("decryptBtn");
const btnWrapper = document.getElementById("btnWrapper");
const statusLine = document.getElementById("statusLine");
const smallState = document.getElementById("smallState");
const linksArea = document.getElementById("linksArea");

if (decryptBtn) {

    decryptBtn.addEventListener("click", () => {

        btnWrapper.remove();

        smallState.textContent =
            I18N.translate("contact.connecting");

        statusLine.textContent =
            I18N.translate("contact.establishing");

        let dots = 0;

        const statusInterval = setInterval(() => {

            dots = (dots + 1) % 4;

            statusLine.textContent =
                I18N.translate("contact.deciphering") +
                ".".repeat(dots);

        }, 200);

        setTimeout(() => {

            smallState.textContent =
                I18N.translate("contact.partialDecryption");

            statusLine.textContent =
                I18N.translate("contact.verifying");

        }, 600);

        setTimeout(() => {

            smallState.textContent =
                I18N.translate("contact.processing");

            statusLine.textContent =
                I18N.translate("contact.reassembling");

        }, 1200);

        setTimeout(() => {

            clearInterval(statusInterval);

            smallState.textContent =
                I18N.translate("contact.accessGranted");

            statusLine.textContent =
                I18N.translate("contact.retrieved");

            linksArea.classList.remove("visually-hidden");

            linksArea.animate(
                [
                    {
                        opacity: 0,
                        transform: "translateY(6px)"
                    },
                    {
                        opacity: 1,
                        transform: "translateY(0)"
                    }
                ],
                {
                    duration: 600,
                    easing: "cubic-bezier(.2,.9,.3,1)"
                }
            );

        }, 2000);
    });
}