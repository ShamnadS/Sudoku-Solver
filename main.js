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
    if (emptyCell === null) return true;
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

console.log(sudokuSolver(puzzle));

module.exports = {
    sudokuSolver,
}