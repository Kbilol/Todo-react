import { X } from "lucide-react";
import { useState } from "react"
import css from "./Dropdown.module.css"


export const Dropdown = ({ children, title = "Показать" }) => {
    const [ isShow, setIsShow ] = useState(false);

    return (
        <div>
            {
                isShow
                ?
                <div >
                    <button className={css.Plus} onClick = { () => setIsShow(false) }> <X /> </button>
                    { children }
                </div>
                :
                <button className={css.Plus} onClick = { () => setIsShow(true) }>{ title }</button>

            }
        </div>
    )
}


// number - 1, 35, 3.14
// boolean - true/false
// array [] - список [1, 2, 3, 4, 5]
// object {} - обекты { title: "...", description: "..." }
// function - функции 