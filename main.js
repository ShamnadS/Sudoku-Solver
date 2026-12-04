const { getExcludedNumberArr } = require("./temp.js");

const findEmptyCell = (puzzle) => {
    for (let rowIndex = 0; rowIndex < puzzle.length; rowIndex++) {
        for (let colIndex = 0; colIndex < puzzle.length; colIndex++) {
            if (puzzle[rowIndex][colIndex] === 0) {
                return { rowIndex, colIndex };
            }
        }
    }
    return null;
}


const sudokuSolver = (puzzle) => {
    const emptyCell = findEmptyCell(puzzle);
    if (emptyCell === null) {
        puzzle.forEach(row => console.log(JSON.stringify(row)));
        return true
    };
    const { rowIndex, colIndex } = emptyCell;
    const ExcludedNumbers = getExcludedNumberArr(rowIndex, colIndex, puzzle);

    for (const number of ExcludedNumbers) {
        puzzle[rowIndex][colIndex] = number;

        if (sudokuSolver(puzzle)) {
            return true;
        }

        puzzle[rowIndex][colIndex] = 0;
    }
    return false;
}

const puzzle = [
    [5, 3, 0, 0, 7, 0, 0, 0, 0],
    [6, 0, 0, 1, 9, 5, 0, 0, 0],
    [0, 9, 8, 0, 0, 0, 0, 6, 0],
    [8, 0, 0, 0, 6, 0, 0, 0, 3],
    [4, 0, 0, 8, 0, 3, 0, 0, 1],
    [7, 0, 0, 0, 2, 0, 0, 0, 6],
    [0, 6, 0, 0, 0, 0, 2, 8, 0],
    [0, 0, 0, 4, 1, 9, 0, 0, 5],
    [0, 0, 0, 0, 8, 0, 0, 7, 9]
];

// const puzzle = [
//     [0, 0, 0, 0, 0, 0, 2, 0, 0],
//     [0, 8, 0, 0, 0, 7, 0, 9, 0],
//     [6, 0, 2, 0, 0, 0, 5, 0, 0],
//     [0, 7, 0, 0, 6, 0, 0, 0, 0],
//     [0, 0, 0, 9, 0, 1, 0, 0, 0],
//     [0, 0, 0, 0, 2, 0, 0, 4, 0],
//     [0, 0, 5, 0, 0, 0, 6, 0, 3],
//     [0, 9, 0, 4, 0, 0, 0, 7, 0],
//     [0, 0, 6, 0, 0, 0, 0, 0, 0]
// ]

// const puzzle = [
//     [1, 0, 3, 0, 5, 0],
//     [0, 5, 0, 1, 0, 3],
//     [2, 0, 4, 0, 6, 0],
//     [0, 6, 0, 2, 0, 4],
//     [3, 0, 5, 0, 1, 0],
//     [0, 1, 0, 3, 0, 5]
// ]

// const puzzle = [
//     [1, 0, 0, 4],
//     [0, 4, 1, 0],
//     [0, 1, 4, 0],
//     [4, 0, 0, 1]
// ];

console.log("\nPuzzle \n------\n")
puzzle.forEach(row => console.log(JSON.stringify(row)))
console.log("\nSolution \n---------\n")
sudokuSolver(puzzle);

module.exports = {
    sudokuSolver,
}