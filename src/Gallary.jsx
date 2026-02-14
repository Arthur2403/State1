import { useState } from 'react'


const images = ["url1.jpg", "url2.jpg", "url3.jpg", "url4.jpg, url5.jpg"]


export default function Gallery() {
    const [index, setIndex] = useState(0)

    function handleNextClick(){
        if(index == 4){
            setIndex(0)
        }
        else{
            setIndex(index + 1)
        }
    }
    function handlePreviousClick(){
        if(index == 0){
            setIndex(4)
        }
        else{
            setIndex(index - 1)
        }
    }

    return(
        <div>
            <button onClick={handleNextClick}>Next</button>
            <button onClick={handlePreviousClick}>Previous</button>
            <img scr = {images[index]} />
        </div>
    )
}