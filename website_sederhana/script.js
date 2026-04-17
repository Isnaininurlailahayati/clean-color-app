    // KONSTANTA
    const GRADIENT_ANGLE = "45deg";

    // ELEMENT
    const colorInput1 = document.getElementById("color1");
    const colorInput2 = document.getElementById("color2");
    const gradientText = document.getElementById("gradientText");
    const favoritesContainer = document.getElementById("favorites");

    // BUTTON
    const btnGradient = document.getElementById("btnGradient");
    const btnCopy = document.getElementById("btnCopy");
    const btnSave = document.getElementById("btnSave");
    const btnDark = document.getElementById("btnDark");

    // FUNCTION
    function getSelectedColors() {
        return {
            color1: colorInput1.value,
            color2: colorInput2.value
        };
    }

    function createGradient(color1, color2) {
        return `linear-gradient(${GRADIENT_ANGLE}, ${color1}, ${color2})`;
    }

    function applyGradient() {
        const { color1, color2 } = getSelectedColors();
        const gradient = createGradient(color1, color2);

        document.body.style.background = gradient;
        gradientText.innerText = `${color1} → ${color2}`;
    }

    function copyGradient() {
        navigator.clipboard.writeText(gradientText.innerText);
        alert("Gradient disalin!");
    }

    function saveFavorite() {
        const { color1, color2 } = getSelectedColors();
        const gradient = createGradient(color1, color2);

        const box = document.createElement("div");
        box.className = "color-box";
        box.style.background = gradient;

        box.addEventListener("click", () => {
            document.body.style.background = gradient;
        });

        favoritesContainer.appendChild(box);
    }

    function toggleDarkMode() {
        document.body.classList.toggle("dark");
    }

    // EVENT LISTENER
    btnGradient.addEventListener("click", applyGradient);
    btnCopy.addEventListener("click", copyGradient);
    btnSave.addEventListener("click", saveFavorite);
    btnDark.addEventListener("click", toggleDarkMode);