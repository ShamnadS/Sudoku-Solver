const getCellArr = (row, column, arr) => {
    const cellLength = 3;
    const cellRow = cellLength * Math.floor(row / cellLength);
    const cellColumn = cellLength * Math.floor(column / cellLength);
    return arr
        .filter((n, i) => i >= cellRow && i < cellRow + cellLength)
        .map((ar) => ar.slice(cellColumn, cellColumn + cellLength));
};

const getIncludedNumberArr = (row, column, arr) => {
    const rowArray = arr[row].filter((n) => n !== 0);
    const columnArray = arr
        .filter((row) => row[column] !== 0)
        .map((row) => row[column]);
    const cellArray = getCellArr(row, column, arr)
        .flat()
        .filter((num) => num !== 0);

    return [rowArray, columnArray, cellArray].flat();
};

const getExcludedNumberArr = (row, column, arr) => {
    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    const included = getIncludedNumberArr(row, column, arr);
    const filterArr = numbers.filter((number) => !included.includes(number));
    return filterArr;
};

module.exports = {
    getCellArr,
    getIncludedNumberArr,
    getExcludedNumberArr,
};
