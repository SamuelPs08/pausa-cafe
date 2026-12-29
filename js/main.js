const tabs = document.querySelectorAll('[role="tab"]');

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((otraTab) => {
      otraTab.setAttribute("aria-selected", "false");
      otraTab.setAttribute("tabindex", "-1");

      document.getElementById(otraTab.getAttribute("aria-controls")).hidden = true;
    });

    tab.setAttribute("aria-selected", "true");
    tab.setAttribute("tabindex", "0");

    document.getElementById(tab.getAttribute("aria-controls")).hidden = false;
  });

  tab.addEventListener("keydown", (event) => {
    const currentIndex = Array.from(tabs).indexOf(tab);
    let nextIndex;

    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % tabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    tabs[nextIndex].focus();
    tabs[nextIndex].click();
  });
});

const recorridoButtons = document.querySelectorAll('.recorrido-selector button');

const recorridoImage = document.getElementById('imagen-recorrido');
const recorridoKicker = document.getElementById('etiqueta-recorrido');
const recorridoTitle = document.getElementById('titulo-recorrido');
const recorridoDescription = document.getElementById('descripcion-recorrido');

recorridoButtons.forEach((button) => {
  button.addEventListener('click', () => {
    recorridoButtons.forEach((otroButton) => {
      otroButton.setAttribute('aria-pressed', 'false');
      otroButton.querySelector('.estado').textContent = 'VER';
    });

    button.setAttribute('aria-pressed', 'true');
    button.querySelector('.estado').textContent = 'ACTIVO';

    recorridoImage.src = button.dataset.image;
    recorridoImage.alt = button.dataset.alt;
    recorridoKicker.textContent = button.dataset.kicker;
    recorridoTitle.textContent = button.dataset.title;
    recorridoDescription.textContent = button.dataset.desc;
  });
});
