import { useState } from "react"


export const Message = () => {
    const [ isMessage, setIsMessage ] = useState(false)

    return (
        <>
            {
                isMessage 
                ?
                <div>
                    <button onClick = { () => setIsMessage(false) }>X</button>
                    <p>Вы получили новое сообщение</p>
                </div>
                :
                <button onClick = { () => setIsMessage(true) }>Показать сообщение</button>
            }
        
        </>
    )
}