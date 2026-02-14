import { useState } from 'react'

export default function Counter() {
    const [count, setCount] = useState(0);

    function handleClick() {
        setCount(count + 1);
        console.log(count + 1)
    }

    return <button onClick={handleClick}>Кліків: {count}</button>
}