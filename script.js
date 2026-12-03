const form = document.getElementById("join-form");
const nameInput = document.getElementById("student-name");
const trackSelect = document.getElementById("track-select");
const statusText = document.getElementById("form-status");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = nameInput.value.trim();
  const track = trackSelect.value;

  if (!name) {
    statusText.textContent = "Please enter your name first.";
    return;
  }

  statusText.textContent = `Thanks, ${name}! Your interest in "${track}" has been noted for this session.`;
  form.reset();
});
