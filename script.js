const modal = document.querySelector("#gift-modal");
const modalTitle = document.querySelector("#modal-title");
const modalMessage = document.querySelector("#modal-message");
const closeButtons = modal.querySelectorAll(".modal-close, .modal-ok");
const backdrop = modal.querySelector(".modal-backdrop");

document.querySelectorAll(".gift-card").forEach((card) => {
  card.querySelector(".card-button").addEventListener("click", () => {
    const giftName = card.dataset.gift;
    modalTitle.textContent = "Ang ganda ng choice mo!";
    modalMessage.textContent = `${giftName} na ang napili mo. Message from Ninong Kurt is on the way!`;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modal.querySelector(".modal-close").focus();
  });
});

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

closeButtons.forEach((button) => button.addEventListener("click", closeModal));
backdrop.addEventListener("click", closeModal);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) {
    closeModal();
  }
});
