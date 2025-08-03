import { Calendar, CalendarCheck, Check, CheckCheck, Search } from "lucide-react"
import  css from "./Menu.module.css"
import { useState } from "react";
import { MenuItem } from "./menuitem";
export const Menu = () => {
    const [current,setCurrent] = useState("dashboard");

    const handlerCurrent = (e) => {
        console.log(e.target.name)
        setCurrent(e.target.name)
    }

    

    return(
        <menu className={css.menu}>
            <MenuItem
                name = "search"
                current={current}
                title = {"Поиск"}
                icon = {<Search/>}
                Action = {handlerCurrent}
            />
            <MenuItem
                name = "completed"
                current = {current}
                title = {"Выполненный"}
                icon = {<CheckCheck/>}
                Action = {handlerCurrent}
            />
            
            <MenuItem
                name = "dashboard"
                current = {current}
                title = {"Сегодня"}
                icon = {<Calendar/>}
                Action = {handlerCurrent}
            />
            </menu>
    )
}