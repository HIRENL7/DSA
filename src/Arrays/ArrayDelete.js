import React from 'react'

const ArrayDelete = () => {

    const eldelete = () => {

        let data = [1, 14, 5, 52, 5, 562, 266, 6]
        let j = data.length - 1
        let i = 3

        for (i; i < j; i++) {
            data[i] = data[i + 1]

        }
        data.length = data.length - 1
        console.log(data)
    }
    eldelete()

    return (
        <>
        </>
    )
}

export default ArrayDelete
