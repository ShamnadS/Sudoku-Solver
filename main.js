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

    if (emptyCell === null) return puzzle;

}


module.exports = {
    sudokuSolver,
}