import { useState } from 'react'

export default function Greatings() {
    const [value, setValue] = setState("")

    return (
    <div>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
        
      <h1>Привіт, {value ? value : "Незнайомець"}</h1>
    </div>
  )
}