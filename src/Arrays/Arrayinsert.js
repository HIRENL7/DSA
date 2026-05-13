
import React,{useRef} from 'react'

const Arrayinsert = () => {
    const elements=useRef(null);
    const postions=useRef(null);
    
    const abc = () => {
        let element = Number(elements.current.value)
        console.log(element)
        let postion = Number(postions.current.value)
        console.log(postion)
        let array = [1, 2, 45, 5, 6, 34, 6, 46, 46]
        let i = array.length - 1;
        for (i; i >= 0; i--) {
            if (i >= postion) {
                array[i + 1] = array[i]
                console.log(array)
                if (i === postion) {
                    array[i]=element
                } 
            }
            console.log(array)
        }

    }




    return (
        <>

            <input type="number" placeholder='postion' ref={postions}  name="" id="positon" />
            <input type="number" name="" ref={elements} placeholder='element' id="element" />
            <button id='btn' onClick={abc} >Add</button>

        </>
    )
}

export default Arrayinsert
