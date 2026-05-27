document.addEventListener("DOMContentLoaded", function () {

  const boxContainer = document.getElementById("box-container");
  const newBoxButton = document.getElementById("new-box-button");
  const colorForm = document.getElementById("color-form");
  const colorInput = document.getElementById("color-input");

  let currentColor = "purple";
  let boxCounter = 1;

  colorForm.addEventListener("submit", function (event) {
    event.preventDefault();

    currentColor = colorInput.value;

    const allBoxes = document.querySelectorAll(".box");

    allBoxes.forEach(function (box) {
      box.style.backgroundColor = currentColor;
    });

    colorInput.value = "";
  });

  function createBox() {

    const box = document.createElement("div");

    box.classList.add("box");

    box.style.backgroundColor = currentColor;

    box.innerText = boxCounter;

    box.setAttribute("data-id", boxCounter);

    boxContainer.appendChild(box);

    boxCounter++;
  }

  newBoxButton.addEventListener("click", function () {
    createBox();
  });

  document.addEventListener("dblclick", function (event) {

    if (event.target.classList.contains("box")) {
      event.target.remove();
    }
  });

  document.addEventListener("mouseover", function (event) {

    if (event.target.classList.contains("box")) {

      event.target.innerText =
        `${event.pageX}, ${event.pageY}`;
    }
  });

  document.addEventListener("mouseout", function (event) {

    if (event.target.classList.contains("box")) {

      event.target.innerText =
        event.target.getAttribute("data-id");
    }
  });

  document.addEventListener("keydown", function (event) {

    if (
      event.key === "N" &&
      document.activeElement !== colorInput
    ) {
      createBox();
    }
  });

});