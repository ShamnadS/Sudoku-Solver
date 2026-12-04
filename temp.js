const getCellArr = (row, column, arr, size) => {
    const rowlength = Math.floor(Math.sqrt(size));
    const cellLength = Math.ceil(Math.sqrt(size));
    const cellRow = rowlength * Math.floor(row / rowlength);
    const cellColumn = cellLength * Math.floor(column / cellLength);
    return arr
        .filter((n, i) => i >= cellRow && i < cellRow + rowlength)
        .map((ar) => ar.slice(cellColumn, cellColumn + cellLength));
};

const getIncludedNumberArr = (row, column, arr, size) => {
    const rowArray = arr[row].filter((n) => n !== 0);
    const columnArray = arr
        .filter((row) => row[column] !== 0)
        .map((row) => row[column]);
    const cellArray = getCellArr(row, column, arr, size)
        .flat()
        .filter((num) => num !== 0);

    return [rowArray, columnArray, cellArray].flat();
};


const getExcludedNumberArr = (row, column, arr) => {
    const size = arr[0].length;
    const numbers = [..."a".repeat(size)].map((c, i) => i + 1)
    const included = getIncludedNumberArr(row, column, arr, size);
    const filterArr = numbers.filter((number) => !included.includes(number));
    return filterArr;
};

module.exports = {
    getCellArr,
    getIncludedNumberArr,
    getExcludedNumberArr,
};
