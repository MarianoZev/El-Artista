(() => {
  const sections = [...document.querySelectorAll(".page")];
  const dotsContainer = document.getElementById("navDots");
  const progressBar = document.getElementById("progressBar");
  const previousButton = document.getElementById("prevSlide");
  const nextButton = document.getElementById("nextSlide");

  let currentIndex = 0;
  let isTransitioning = false;
  let wheelLocked = false;
  let touchStartY = 0;

  // Crea los indicadores de navegación según el número real de diapositivas.
  const dots = sections.map((section, index) => {
    const dot = document.createElement("button");
    dot.className = "nav-dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `Ir a la diapositiva ${index + 1}`);
    dot.addEventListener("click", () => goTo(index));
    dotsContainer.appendChild(dot);
    return dot;
  });

  function updateNavigation() {
    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentIndex);
      dot.setAttribute("aria-current", index === currentIndex ? "step" : "false");
    });
    progressBar.style.width = `${((currentIndex + 1) / sections.length) * 100}%`;
    previousButton.disabled = currentIndex === 0;
    nextButton.disabled = currentIndex === sections.length - 1;
    previousButton.style.opacity = previousButton.disabled ? ".35" : "1";
    nextButton.style.opacity = nextButton.disabled ? ".35" : "1";
  }

  function goTo(index) {
    if (isTransitioning || index < 0 || index >= sections.length || index === currentIndex) return;
    isTransitioning = true;
    sections[currentIndex].classList.remove("visible");
    currentIndex = index;
    sections[currentIndex].classList.add("visible");
    updateNavigation();
    window.setTimeout(() => { isTransitioning = false; }, 750);
  }

  function changeSection(direction) {
    goTo(currentIndex + direction);
  }

  previousButton.addEventListener("click", () => changeSection(-1));
  nextButton.addEventListener("click", () => changeSection(1));

  window.addEventListener("keydown", (event) => {
    if (["ArrowDown", "ArrowRight", "PageDown", " "].includes(event.key)) {
      event.preventDefault();
      changeSection(1);
    } else if (["ArrowUp", "ArrowLeft", "PageUp"].includes(event.key)) {
      event.preventDefault();
      changeSection(-1);
    } else if (event.key === "Home") {
      goTo(0);
    } else if (event.key === "End") {
      goTo(sections.length - 1);
    }
  });

  // Bloquea la rueda durante un breve instante para evitar saltar varias diapositivas.
  window.addEventListener("wheel", (event) => {
    if (Math.abs(event.deltaY) < 12 || wheelLocked) return;
    wheelLocked = true;
    changeSection(event.deltaY > 0 ? 1 : -1);
    window.setTimeout(() => { wheelLocked = false; }, 850);
  }, { passive: true });

  // Gesto vertical para pantallas táctiles.
  window.addEventListener("touchstart", (event) => {
    touchStartY = event.changedTouches[0].screenY;
  }, { passive: true });

  window.addEventListener("touchend", (event) => {
    const distance = touchStartY - event.changedTouches[0].screenY;
    if (Math.abs(distance) > 45) changeSection(distance > 0 ? 1 : -1);
  }, { passive: true });

  updateNavigation();
})();
