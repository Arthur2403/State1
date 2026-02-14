export default function Button() {
    function handleClick() {
        alert('Click!!!')
    }
    return <button onClick={handleClick}>Натисни мене</button> //Передача без () щоб handleClick не виконувався на почтку рендеринга
}