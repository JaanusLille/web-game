export function showPauseModal() {
  const modal = document.getElementById("pause-modal");
  if (modal) {
    modal.classList.remove("hidden");
    console.log("PAUSE MODAL ON");
  }
}

export function hidePauseModal() {
  const modal = document.getElementById("pause-modal");
  if (modal) {
    modal.classList.add("hidden");
    console.log("PAUSE MODAL OFF");
  }
}