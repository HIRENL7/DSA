import React from 'react'

const ArrauUpdate = () => {

    const update = () => {

        let data = [1, 14, 5, 52, 5, 562, 266, 6]

        let postion = 2;
        let ele=34;
        for( let i=postion;i<=data.length;i++){
            data[i]=data[i+1]
            console.log(data)
        }



    }


    return (
        <>

        </>
    )
}

export default ArrauUpdate
