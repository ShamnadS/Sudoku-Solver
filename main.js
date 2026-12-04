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


const isNumberValid = (rowIndex, colIndex, number, arr) => {
    const excludedNumbers = getExcludedNumberArr(rowIndex, colIndex, arr);
    return excludedNumbers.includes(number);
}

const backtracking = (rowIndex, colIndex, prevExcludedNumber, puzzle) => {
    if (!prevExcludedNumber.includes(puzzle[rowIndex][colIndex])) {
        backtracking(rowIndex, colIndex - 2, prevExcludedNumber, puzzle)
    }
    const excludedNumber = getExcludedNumberArr(rowIndex, colIndex, puzzle);
    // console.log(excludedNumber, rowIndex, colIndex, puzzle)
    if (excludedNumber[0] === undefined) {
        backtracking(rowIndex, colIndex - 1, excludedNumber, puzzle);
    } else {
        puzzle[rowIndex][colIndex] = excludedNumber[0];
    }
}

const sudokuSolver = (puzzle) => {
    const emptyCell = findEmptyCell(puzzle);

    if (emptyCell !== null) {

        const { rowIndex, colIndex } = emptyCell;
        if (rowIndex === 2) return;
        let excludedNumber = getExcludedNumberArr(rowIndex, colIndex, puzzle);

        if (excludedNumber[0] === undefined) {
            excludedNumber[0] = 0;
            backtracking(rowIndex, colIndex - 1, excludedNumber, puzzle);
        }
        puzzle[rowIndex][colIndex] = excludedNumber[0];


        sudokuSolver(puzzle);
    }
    return puzzle;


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

console.log(sudokuSolver(puzzle))

module.exports = {
    sudokuSolver,
}