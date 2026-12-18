/* ===== NAZAR.dev — скрипты ===== */

const TG_USER = "irlec";            // Telegram: @irlec
const WA_PHONE = "77471897066";     // WhatsApp: +7 747 189 70 66

// --- Мобильное меню ---
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
burger.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => nav.classList.remove("open"))
);

// --- Кнопки "Заказать" из цен: подставляют тариф в форму ---
document.querySelectorAll("[data-plan]").forEach(btn => {
  btn.addEventListener("click", () => {
    const select = document.getElementById("fService");
    const plan = btn.getAttribute("data-plan");
    [...select.options].forEach(o => { if (o.text === plan) select.value = o.value; });
  });
});

// --- Отправка заявки: куда нажал, туда и перекидывает ---
const form = document.getElementById("orderForm");
let clickedBtn = null;

form.querySelectorAll("button[type=submit]").forEach(btn => {
  btn.addEventListener("click", () => { clickedBtn = btn; });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name    = document.getElementById("fName").value.trim();
  const contact = document.getElementById("fContact").value.trim();
  const service = document.getElementById("fService").value;
  const message = document.getElementById("fMessage").value.trim();

  const text =
`НОВАЯ ЗАЯВКА С САЙТА

Имя: ${name}
Контакт: ${contact}
Услуга: ${service}
Сообщение: ${message || "-"}
-------------
NAZAR.dev`;

  const encoded = encodeURIComponent(text);

  // Определяем, в какой мессенджер перекидывать
  const toTelegram = clickedBtn ? clickedBtn.classList.contains("btn--tg") : true;

  if (toTelegram) {
    window.location.href = `https://t.me/${TG_USER}?text=${encoded}`;
  } else {
    window.location.href = `https://wa.me/${WA_PHONE}?text=${encoded}`;
  }

  // Показываем сообщение об успехе
  const note = document.createElement("div");
  note.className = "form__success";
  note.style.display = "block";
  note.textContent = toTelegram
    ? "Заявка сформирована! Подтвердите отправку в открывшемся Telegram."
    : "Заявка сформирована! Подтвердите отправку в открывшемся WhatsApp.";
  form.appendChild(note);
  form.reset();

  setTimeout(() => note.remove(), 8000);
});

// --- Анимация появления блоков при прокрутке ---
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
