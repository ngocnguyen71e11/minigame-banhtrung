
/* =========================
   KHAI BÁO NGUYÊN LIỆU
========================= */
const ingredients = {
    "la-dong": {
        name: "Листья донг",
        icon: "",
        description: "Положите листья донг на стол."
    },

    "nep": {
        name: "Клейкий рис",
        icon: "🌾",
        description: "Добавьте слой клейкого риса."
    },

    "dau-xanh": {
        name: "Маш (зелёные бобы)",
        icon: "🫘",
        description: "Добавьте слой зелёных бобов."
    },

    "thit": {
        name: "Свинина",
        icon: "🥩",
        description: "Положите свинину в середину."
    },

    "lat": {
        name: "Бамбуковые завязки",
        icon: "🪢",
        description: "Крепко завяжите пирог."
    },

    "ca-rot": {
        name: "Морковь",
        icon: "🥕"
    },

    "khoai-tay": {
        name: "Картофель",
        icon: "🥔"
    },

    "hanh-la": {
        name: "Зелёный лук",
        icon: "🧅"
    }
};


/* =========================
   THỨ TỰ GÓI BÁNH
========================= */

const correctOrder = [
    "la-dong",
    "nep",
    "dau-xanh",
    "thit",
    "dau-xanh",
    "nep",
    "la-dong",
    "lat"
];

const stepDescriptions = [
    "Шаг 1: Положите листья донг на стол.",
    "Шаг 2: Добавьте слой клейкого риса.",
    "Шаг 3: Добавьте зелёные бобы.",
    "Шаг 4: Положите свинину в середину.",
    "Шаг 5: Добавьте ещё один слой зелёных бобов.",
    "Шаг 6: Покройте начинку слоем клейкого риса.",
    "Шаг 7: Заверните начинку в листья донг.",
    "Шаг 8: Крепко завяжите пирог бамбуковыми завязками."
];


/* =========================
   LẤY CÁC PHẦN TỬ HTML
========================= */

const introScreen = document.getElementById("intro-screen");
const gameScreen = document.getElementById("game-screen");
const cookingScreen = document.getElementById("cooking-screen");
const resultScreen = document.getElementById("result-screen");

const startButton = document.getElementById("start-button");
const restartButton = document.getElementById("restart-button");
const playAgainButton = document.getElementById("play-again-button");

const ingredientButtons = document.querySelectorAll(".ingredient");

const stepCounter = document.getElementById("step-counter");
const progressBar = document.getElementById("progress-bar");
const instructionText = document.getElementById("instruction-text");

const cakeLayers = document.getElementById("cake-layers");
const selectedIngredients = document.getElementById("selected-ingredients");
const cakeCaption = document.getElementById("cake-caption");

const resultIcon = document.getElementById("result-icon");
const resultTitle = document.getElementById("result-title");
const resultDescription = document.getElementById("result-description");
const finalCake = document.getElementById("final-cake");

const cookingBar = document.getElementById("cooking-bar");
const cookingTime = document.getElementById("cooking-time");
const cookingStatus = document.getElementById("cooking-status");


/* =========================
   BIẾN TRÒ CHƠI
========================= */

let currentStep = 0;
let gameEnded = false;
let cookingTimer = null;
let selectedIngredientIds = [];
let isCakeCorrect = true;


/* =========================
   HIỂN THỊ MÀN HÌNH
========================= */

function showScreen(screen) {

    introScreen.classList.add("hidden");
    gameScreen.classList.add("hidden");
    cookingScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");

    screen.classList.remove("hidden");
}


/* =========================
   BẮT ĐẦU TRÒ CHƠI
========================= */

function startGame() {
    clearInterval(cookingTimer);

    currentStep = 0;
    gameEnded = false;
    isCakeCorrect = true;
    selectedIngredientIds = [];

    cakeLayers.innerHTML = "";
    selectedIngredients.innerHTML =
        "Пока нет выбранных ингредиентов";

    cakeCaption.textContent =
        "Здесь будет ваш баньчынг!";


    progressBar.style.width = "0%";
    stepCounter.textContent = "0 / 8";

    document.getElementById("stage-name").textContent =
        "Приготовление";

    // Xóa trạng thái bánh hỏng từ lượt trước
    finalCake.classList.remove("broken");
    finalCake.classList.add("hidden");

    ingredientButtons.forEach(button => {
        button.disabled = false;
        button.style.opacity = "1";
    });

    updateInstruction();
    showScreen(gameScreen);
}


/* =========================
   CẬP NHẬT HƯỚNG DẪN
========================= */

function updateInstruction() {

    if (currentStep < correctOrder.length) {

        instructionText.textContent =
            stepDescriptions[currentStep];

    }
}


/* =========================
   NGƯỜI CHƠI CHỌN NGUYÊN LIỆU
========================= */

ingredientButtons.forEach(button => {

    button.addEventListener("click", function () {

        if (gameEnded) return;

        const selectedIngredient =
            this.dataset.ingredient;

        checkIngredient(selectedIngredient);

    });

});


/* =========================
   KIỂM TRA NGUYÊN LIỆU
========================= */

function checkIngredient(ingredientId) {
    // Xác định nguyên liệu đúng ở bước hiện tại
    const expectedIngredient = correctOrder[currentStep];

    // Nếu chọn sai, ghi nhận bánh bị hỏng
    if (ingredientId !== expectedIngredient) {
        isCakeCorrect = false;
    }

    // Thêm nguyên liệu vào bánh
    addIngredient(ingredientId);

    // Lưu lựa chọn
    selectedIngredientIds.push(ingredientId);

    // Tăng số bước
    currentStep++;

    // Cập nhật tiến trình
    updateProgress();

    // Đủ 8 nguyên liệu thì bắt đầu nấu
    if (currentStep === correctOrder.length) {
        gameEnded = true;

        ingredientButtons.forEach(button => {
            button.disabled = true;
        });

        setTimeout(startCooking, 500);
    } else {
        updateInstruction();
    }
}


/* =========================
   THÊM NGUYÊN LIỆU VÀO BÁNH
========================= */

function addIngredient(ingredientId) {

    const ingredient = ingredients[ingredientId];

    // Tạo lớp nguyên liệu
    const layer = document.createElement("div");

    layer.classList.add("cake-layer");

    if (ingredientId === "la-dong") {
        layer.innerHTML = `
        <div class="dong-leaf">
            <div class="leaf-vein"></div>
            <div class="leaf-vein side-left"></div>
            <div class="leaf-vein side-right"></div>
        </div>
    `;
    } else {
        layer.textContent = ingredient.icon;
    }

    // Đặt vị trí tùy theo từng bước
    const positions = [
        { top: "0px", left: "0px" },
        { top: "10px", left: "0px" },
        { top: "20px", left: "0px" },
        { top: "30px", left: "0px" },
        { top: "40px", left: "0px" },
        { top: "50px", left: "0px" },
        { top: "60px", left: "0px" },
        { top: "70px", left: "0px" }
    ];

    const position = positions[currentStep];

    layer.style.top = position.top;
    layer.style.left = position.left;

    cakeLayers.appendChild(layer);

    // Cập nhật danh sách nguyên liệu
    if (currentStep === 0) {
        selectedIngredients.innerHTML = "";
    }

    const tag = document.createElement("span");

    tag.classList.add("selected-tag");

    tag.textContent =
        ingredient.icon + " " + ingredient.name;

    selectedIngredients.appendChild(tag);

    // Hiệu ứng chiếc bánh
    const cake = document.getElementById("cake");

    cake.animate(
        [
            { transform: "scale(1)" },
            { transform: "scale(1.08)" },
            { transform: "scale(1)" }
        ],
        {
            duration: 350,
            easing: "ease-out"
        }
    );

    cakeCaption.textContent =
    "Добавлено: " + ingredient.name;
}


/* =========================
   CẬP NHẬT TIẾN TRÌNH
========================= */

function updateProgress() {
    const percentage =
        (currentStep / correctOrder.length) * 100;

    progressBar.style.width = percentage + "%";

    stepCounter.textContent =
        currentStep + " / " + correctOrder.length;
}


/* =========================
   THUA CUỘC
========================= */

function loseGame() {

    gameEnded = true;

    resultIcon.textContent = "😢";

    resultTitle.textContent = "BẠN ĐÃ THUA!";

    resultDescription.textContent =
        "Rất tiếc! Bạn đã chọn sai nguyên liệu hoặc không đúng thứ tự. Hãy thử lại để hoàn thành chiếc bánh chưng nhé!";

    finalCake.classList.add("hidden");

    showScreen(resultScreen);

}


/* =========================
   BẮT ĐẦU NẤU BÁNH
========================= */

function startCooking() {

    document.getElementById("stage-name").textContent =
        "Nấu bánh";

    showScreen(cookingScreen);

    let percentage = 0;

    cookingBar.style.width = "0%";

    cookingTime.textContent = "0%";

    cookingStatus.textContent =
         "Подготовка к варке...";

    cookingTimer = setInterval(() => {

        percentage += 2;

        cookingBar.style.width =
            percentage + "%";

        cookingTime.textContent =
            percentage + "%";

        if (percentage === 20) {

            cookingStatus.textContent =
                "🔥 Огонь горит, пирог нагревается!";

        }

        if (percentage === 40) {

            cookingStatus.textContent =
                "💨 Вода кипит, пирог варится!";

        }

        if (percentage === 60) {

            cookingStatus.textContent =
               "🍃 Пирог постепенно готовится!";

        }

        if (percentage === 80) {

            cookingStatus.textContent =
                "⏳ Осталось совсем немного!";

        }

        if (percentage >= 100) {

            clearInterval(cookingTimer);

            cookingStatus.textContent =
                "🎉 Баньчынг готов!";

            setTimeout(() => {
                winGame();
            }, 1200);

        }

    }, 100);

}


/* =========================
   CHIẾN THẮNG
========================= */
function winGame() {
    showScreen(resultScreen);

    finalCake.classList.remove("hidden");
    finalCake.classList.remove("broken");

    if (!isCakeCorrect) {
        resultIcon.textContent = "😭";
        resultTitle.textContent = "БАНЬЧЫНГ ИСПОРЧЕН!";

        resultDescription.textContent =
            "Ой, нет! Вы выбрали неправильные ингредиенты или нарушили порядок. Пирог испортился во время варки!";

        finalCake.classList.add("broken");

    } else {
        resultIcon.textContent = "🎉";
        resultTitle.textContent = "ПОЗДРАВЛЯЕМ!";

        resultDescription.textContent =
            "Вы выбрали все 8 ингредиентов в правильном порядке и приготовили красивый баньчынг!";
    }
}

/* =========================
   NÚT CHƠI LẠI
========================= */

startButton.addEventListener("click", startGame);

restartButton.addEventListener("click", startGame);

playAgainButton.addEventListener("click", startGame);


/* =========================
   KHỞI TẠO
========================= */

showScreen(introScreen);
