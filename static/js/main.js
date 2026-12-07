
const calculatorScreen = document.getElementById("calculatorScreen");
const welcomeScreen = document.getElementById("welcomeScreen");
const birthdayScreen = document.getElementById("birthdayScreen");
const cakeScreen = document.getElementById("cakeScreen");

const dateDisplay = document.getElementById("dateDisplay");
const errorMessage = document.getElementById("errorMessage");

const keypad = document.getElementById("keypad");
const confirmDate = document.getElementById("confirmDate");
const openSurprise = document.getElementById("openSurprise");

const goToCake = document.getElementById("goToCake");
const blowCandles = document.getElementById("blowCandles");
const wishMessage = document.getElementById("wishMessage");
const goToMemories = document.getElementById("goToMemories");
const memoriesScreen = document.getElementById("memoriesScreen");
let enteredDate = "";

// تحديث شاشة التاريخ
function updateDisplay() {
    const day = enteredDate.slice(0, 2);
    const month = enteredDate.slice(2, 4);
    const year = enteredDate.slice(4, 8);

    if (enteredDate.length === 0) {
        dateDisplay.textContent = "DD / MM / YYYY";
    } else if (enteredDate.length <= 2) {
        dateDisplay.textContent = day;
    } else if (enteredDate.length <= 4) {
        dateDisplay.textContent = `${day} / ${month}`;
    } else {
        dateDisplay.textContent = `${day} / ${month} / ${year}`;
    }
}

// أزرار الآلة الحاسبة
keypad.addEventListener("click", function (event) {
    const button = event.target.closest("button");

    if (!button) return;

    if (button.dataset.number !== undefined && enteredDate.length < 8) {
        enteredDate += button.dataset.number;
    }

    if (button.dataset.action === "clear") {
        enteredDate = "";
    }

    if (button.dataset.action === "delete") {
        enteredDate = enteredDate.slice(0, -1);
    }

    errorMessage.textContent = "";
    updateDisplay();
});

// تأكيد التاريخ
confirmDate.addEventListener("click", async function () {
    if (enteredDate.length !== 8) {
        errorMessage.textContent = "اكتبي التاريخ كامل الأول ❤️";
        return;
    }

    const formattedDate =
        `${enteredDate.slice(0, 2)}/${enteredDate.slice(2, 4)}/${enteredDate.slice(4, 8)}`;

    confirmDate.disabled = true;
    confirmDate.textContent = "لحظة واحدة...";

    try {
        const response = await fetch("/unlock", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ date: formattedDate })
        });

        const result = await response.json();

        if (result.success) {
            calculatorScreen.hidden = true;
            welcomeScreen.hidden = false;
        } else {
            errorMessage.textContent = "التاريخ مش صحيح، حاولي تاني ❤️";
        }
    } catch (error) {
        errorMessage.textContent = "حصلت مشكلة في الاتصال، حاولي تاني";
    }

    confirmDate.disabled = false;
    confirmDate.textContent = "تأكيد التاريخ ❤️";
});

// فتح المفاجأة
openSurprise.addEventListener("click", function () {
    welcomeScreen.hidden = true;
    birthdayScreen.hidden = false;
    startFloatingHearts();
});

// القلوب والكلمات المتحركة
function startFloatingHearts() {
    const container = document.getElementById("floatingHearts");

    if (!container || container.dataset.started === "true") return;

    container.dataset.started = "true";

    const messages = [
        "بحبك",
        "بعشقك",
        "بموت فيكي",
        "يا أجمل حاجة",
        "❤️",
        "♡",
        "كل سنة وإنتي طيبة",
        "يا حبيبتي"
    ];

    setInterval(() => {
        const item = document.createElement("span");

        item.className = "floating-item";
        item.textContent =
            messages[Math.floor(Math.random() * messages.length)];

        item.style.left = Math.random() * 100 + "%";
        item.style.animationDuration = (5 + Math.random() * 5) + "s";
        item.style.fontSize = (16 + Math.random() * 13) + "px";

        container.appendChild(item);

        setTimeout(() => item.remove(), 11000);
    }, 650);
}

// الانتقال إلى شاشة التورتة
goToCake.addEventListener("click", function () {
    birthdayScreen.hidden = true;
    cakeScreen.hidden = false;
});

// إطفاء الشموع
blowCandles.addEventListener("click", function () {
    document.querySelectorAll(".candle").forEach(candle => {
        candle.classList.add("blown");
    });

    wishMessage.textContent = "يارب كل أمنياتك تتحقق ❤️";

    blowCandles.hidden = true;
    goToMemories.hidden = false;
});

updateDisplay();

// الانتقال إلى كتاب الذكريات
goToMemories.addEventListener("click", function () {
    cakeScreen.hidden = true;
    memoriesScreen.hidden = false;
});
