import { useState } from 'react'


const images = ["https://i.imgur.com/1bX5QH6.jpg", "https://i.imgur.com/MK3eW3Am.jpg", "https://i.imgur.com/lICfvbD.jpg"]


export default function Gallery() {
    const [index, setIndex] = useState(0)
    function handleNextClick(){
        if(index == 2){
            setIndex(0)
        }
        else{
            setIndex(index + 1)
        }
    }
    function handlePreviousClick(){
        if(index == 0){
            setIndex(2)
        }
        else{
            setIndex(index - 1)
        }
    }

    return(
        <div>
            <button onClick={handleNextClick}>Next</button>
            <button onClick={handlePreviousClick}>Previous</button>
            <img src = {images[index]} />
        </div>
    )
}