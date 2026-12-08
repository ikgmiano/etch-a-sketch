const canvas = document.querySelector(".canvas");
const resizeButton = document.querySelector(".resize-button");

const redButton = document.querySelector(".color-tile#red");
const orangeButton = document.querySelector(".color-tile#orange");
const yellowButton = document.querySelector(".color-tile#yellow");
const greenButton = document.querySelector(".color-tile#green");
const blueButton = document.querySelector(".color-tile#blue");
const indigoButton = document.querySelector(".color-tile#indigo");
const violetButton = document.querySelector(".color-tile#violet");
const grayButton = document.querySelector(".color-tile#gray");
const blackButton = document.querySelector(".color-tile#black");
const colorList = [redButton, orangeButton, yellowButton, greenButton, blueButton, indigoButton, violetButton, grayButton, blackButton];

let dimension = 50;
let colorHighlight = blackButton;
let color = "black";

canvas.addEventListener("mouseover", event => {
    const target = event.target;
    if (target === canvas) return;

    target.style.backgroundColor = color;
});

resizeButton.addEventListener("click", event => {
    let size = window.prompt("Dimension (1-100)");
    while (size < 0 || size > 100) {
        size = window.prompt("Dimension (1-100)");
    }

    dimension = size;
    canvas.replaceChildren();
    generateGrids();
});

colorList.forEach(e => e.addEventListener("click", event => {
    const target = event.target;
    color = target.id;
    colorHighlight.classList.remove("highlighted");
    colorHighlight = target;
    colorHighlight.classList.add("highlighted");
}));

function generateGrids() {
    const width =  `${canvas.clientWidth / dimension}px`;
    const height = `${canvas.clientHeight / dimension}px`;

    for (let i = 0; i < (dimension * dimension); i++) {
        const grid = document.createElement("div");
        grid.style.width = width;
        grid.style.height = height;

        canvas.appendChild(grid);
    }
}

generateGrids(canvas, dimension);