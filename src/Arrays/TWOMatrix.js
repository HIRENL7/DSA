import React from 'react'

const TWOMatrix = () => {
    
    const matrix = [[11, 2, 34, 5, 6], [1, 3, 0, 6, 7, 8, 8]]
    let n = matrix.length - 1


    let rows = new Set();
    let cols = new Set();

    for (let i = 0; i <= n; i++) {
        for (let j = 0; j <= matrix[i].length - 1; j++) {
            if (matrix[i][j] === 0) {
                rows.add(i);
                cols.add(j);
            }
        }
    }
    for (let i = 0; i <= n; i++) {
        for (let j = 0; j <= matrix[i].length - 1; j++) {
            if (rows.has(i) || cols.has(j)) {
                matrix[i][j] = 0

            }
        }
    }
    console.log(matrix)
    // let i = 0;
    // let j = array.length - 1
    // for (i; i <= j; i++) {
    //     let n = array[i].length - 1
    //     for (let m = 0; m <= n; m++) {
    //         console.log(array[i][m])
    //     }
    // }
    // for (let i of array) {
    //     for(let j of i){
    //         console.log(j)
    //     }
    //     console.log(i)

    // }
    return (
        <>
        </>
    )
}

export default TWOMatrix
