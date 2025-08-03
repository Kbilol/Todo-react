import { useState } from "react"

export const Menu = () => {
    const [ isActive, setIsActive ] = useState(false)
    return (
        <>
            {
                isActive 
                ?
                <ul>
                <li><button onClick = { () => setIsActive(prev => !prev) }>X</button></li>
                <li>Home</li>
                <li>About</li>
                <li>Contact</li>
                </ul>
                :
                <button onClick = { () => setIsActive(prev => !prev) }>Menu</button>
            }
        
        </>
    )
}