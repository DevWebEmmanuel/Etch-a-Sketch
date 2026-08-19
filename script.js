const container = document.querySelector("body"), 
    grid = document.createElement("div"),
    abutton = document.createElement("button");

grid.classList.add("grid");

abutton.textContent = "New Grid!";
abutton.classList.add("newGridBtn");

container.appendChild(abutton);
container.appendChild(grid);

const MAX_SIDE = 100;

function createGrid(size) {

    // 1- The old grid is being removed
    while (grid.firstChild) {
        grid.removeChild(grid.firstChild);
    };

    const cellSizePercent = 100 / size;

    const fragment = document.createDocumentFragment();

    for (let i = 0; i < size * size; i++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.style.width = cellSizePercent + "%";
        cell.style.height = cellSizePercent + "%";
        fragment.appendChild(cell);
    }
    grid.appendChild(fragment);
}

function askForNewGrid() {
    const input = prompt(`Combien de carré par coté voulez-vous ? (max ${MAX_SIDE})`);

    if (input === null) return;

    const size = parseInt(input, 10);

    if (isNaN(size) || size <= 0) {
        alert("Veuillez entrer un nombre entier valide et positif.");
        return;
    }

    if (size > MAX_SIDE) {
        alert(`Le nombre maximum de carrés par coté est ${MAX_SIDE}.`);
        return;
    }

    createGrid(size);
    hoverEffect();
}

function hoverEffect() {
    
    const allCell = document.querySelectorAll(".cell");

    allCell.forEach((square) => {
        
        const handleMouseenter = () => {
            square.style.backgroundColor = "#61dafb";
        }

        square.addEventListener("mouseenter", handleMouseenter);
    })
}

abutton.addEventListener("click", askForNewGrid);

createGrid(16);
hoverEffect()
