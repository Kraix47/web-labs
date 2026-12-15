// 1. Збереження інформації про систему в localStorage та вивід у футері
const systemInfo = {
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    language: navigator.language,
    cookiesEnabled: navigator.cookieEnabled
};

localStorage.setItem("systemInfo", JSON.stringify(systemInfo));

const savedInfo = JSON.parse(localStorage.getItem("systemInfo"));
const systemInfoEl = document.getElementById("system-info");
if (savedInfo && systemInfoEl) {
    systemInfoEl.textContent = `ОС/Платформа: ${savedInfo.platform} | Мова: ${savedInfo.language} | Браузер: ${savedInfo.userAgent}`;
}

// 2. Завантаження коментарів (Варіант 18)
const commentsContainer = document.getElementById("comments-list");

fetch("https://jsonplaceholder.typicode.com/posts/18/comments")
    .then((response) => response.json())
    .then((comments) => {
        commentsContainer.innerHTML = "";
        comments.forEach((comment) => {
            const item = document.createElement("div");
            item.className = "comment-item";
            item.innerHTML = `
                <h3>${comment.name}</h3>
                <p class="comment-email">${comment.email}</p>
                <p>${comment.body}</p>
            `;
            commentsContainer.appendChild(item);
        });
    })
    .catch(() => {
        commentsContainer.textContent = "Не вдалося завантажити коментарі.";
    });

// 3. Модальне вікно (автоматично через 1 хвилину + ручне відкриття)
const modal = document.getElementById("feedback-modal");
const openModalBtn = document.getElementById("open-modal-btn");
const closeModalBtn = document.getElementById("close-modal-btn");

function openModal() {
    modal.classList.remove("hidden");
}

function closeModal() {
    modal.classList.add("hidden");
}

openModalBtn.addEventListener("click", openModal);
closeModalBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
});

setTimeout(openModal, 60000);

// 4. Денна/нічна тема (автоматично за часом + перемикач)
const themeToggleBtn = document.getElementById("theme-toggle");

function applyTheme(isDark) {
    document.body.classList.toggle("dark-theme", isDark);
    themeToggleBtn.textContent = isDark ? "Денна тема" : "Нічна тема";
}

const currentHour = new Date().getHours();
const isNightTime = currentHour < 7 || currentHour >= 21;
applyTheme(isNightTime);

themeToggleBtn.addEventListener("click", () => {
    const isDarkNow = document.body.classList.contains("dark-theme");
    applyTheme(!isDarkNow);
});
