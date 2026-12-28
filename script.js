const btn = document.querySelector("#modeBtn");

btn.addEventListener("click", function () {
    const isCode = document.body.classList.toggle("code-mode");
    btn.textContent = isCode ? "Pixel Mode 🎨" : "Code Mode 💻";
});