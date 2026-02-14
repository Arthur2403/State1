import { useState } from 'react'

export default function Theme() {
    const [isDark, setIsDark] = setState(False)
    function handleClick(){
        setIsDark(!isDark);
    }
    return(
        <div style = {{backgroundColor: isDark ? "black" : "white"}}>
            <p style = {{color: isDark ? "white" : "black"}}>Text</p>
            <p style = {{color: isDark ? "white" : "black"}}>A bit more text</p>
            <button onClick = {handleClick} style = {{color: isDark ? "white" : "black"}}>Change theme</button>
        </div>
    )
}