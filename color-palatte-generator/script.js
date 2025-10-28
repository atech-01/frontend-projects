const generateBtn = document.getElementById("generate-btn");
const palatteContainer = document.querySelector(".palatte-container");
const copyBtn = document.querySelector(".copy-btn");

generateBtn.addEventListener("click", generatePalatte);

palatteContainer.addEventListener("click", function (e) {
  if (e.target.classList.contains("copy-btn")) {
    const hexValue = e.target.previousElementSibling.textContent;
    console.log(hexValue);
    navigator.clipboard
      .writeText(hexValue)
      .then(() => {
        showCopySuccess(e.target);
      })
      .catch((err) => console.log(err));

    // console.log("Hello Copied");
  } else if (e.target.classList.contains("color")) {
    const hexValue =
      e.target.nextElementSibling.querySelector(".hex-value").testContent;

    navigator.clipboard
      .writeText(hexValue)
      .then(() => {
        showCopySuccess(e.target.nextElementSibling.querySelector(".copy-btn"));
      })
      .catch((err) => console.log(err));
  }
});

function showCopySuccess(element) {
  element.classList.remove("far", "fa-copy");
  element.classList.add("fas", "fa-check");

  element.style.color = "#48bb78";

  setTimeout(() => {
    element.classList.add("far", "fa-copy");
    element.classList.remove("fas", "fa-check");
    element.style.color = "";
  }, 1000);
}

function generatePalatte() {
  let colors = [];

  for (let i = 0; i < 10; i++) {
    colors.push(generateRandomColor());
  }

  updatePalatteDisplay(colors);
}

function generateRandomColor() {
  let letters = "0123456789ABCDEF";

  let color = "#";

  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }

  return color;
}

function updatePalatteDisplay(colors) {
  let colorBoxes = document.querySelectorAll(".color-box");

  colorBoxes.forEach((box, index) => {
    console.log(index);
    const color = colors[index];
    const colorDiv = box.querySelector(".color");
    const hexValue = box.querySelector(".hex-value");

    colorDiv.style.backgroundColor = color;
    hexValue.textContent = color;
  });
}

// generatePalatte();
