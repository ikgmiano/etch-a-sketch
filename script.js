let dimension = 50;

const canvas = document.querySelector(".canvas");
canvas.addEventListener("mouseover", event => {
    const target = event.target;
    if (target === canvas) return;

    target.style.backgroundColor = "black";
});


function generateGrids(canvas, dimension) {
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