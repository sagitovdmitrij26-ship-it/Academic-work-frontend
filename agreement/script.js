const storageType = {
  getItem: (item) => {
    const cookies = document.cookie
      .split("; ")
      .map((cookie) => cookie.split("="))
      .reduce((acc, [key, value]) => ({ ...acc, [key.trim()]: value }), {});
    return cookies[item];
  },
  setItem: (item, value) => {
    document.cookie = `${item}=${value};`;
  },
};

const agree = "jdc_consent";
const showPopup = () => !storageType.getItem(agree);
const saveToStorage = () => storageType.setItem(agree, true);

window.addEventListener("load", () => {
  const acceptFn = (event) => {
    saveToStorage(storageType);
    agreePopup.classList.add("hidden");
  };
  const agreePopup = document.getElementById("consent-popup");
  const acceptBtn = document.getElementById("accept");

  acceptBtn.addEventListener("click", acceptFn);

  if (showPopup(storageType)) {
    setTimeout(() => {
      agreePopup.classList.remove("hidden");
    }, 2000);
  }
});
/* ==================================================Домашняя работа от 1.08.2026 (Открывать условия)========================================================================== */

/* Получим на странице элементы которые должны открываться при загрузке страницы (window) */
window.addEventListener("load", () => {
  const modalConditions = document.getElementById("modalConditions");
  const openConditions = document.getElementById("openConditions");
  const closeModal = document.getElementById("closeModal");

  /* Открытие модального окна при нажатии на ссылку */
  openConditions.addEventListener("click", (e) => {
    e.preventDefault(); // не переходить по href="#"
    modalConditions.classList.remove("hidden");
  });

  /* закрытие модального окна при нажатии на кнопку "закрыть" */
  closeModal.addEventListener("click", () => {
    modalConditions.classList.add("hidden");
  });
});
