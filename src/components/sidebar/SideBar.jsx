import { CalendarCheck, Check, Search } from "lucide-react"
import css from "./SideBar.module.css"
import { Menu } from "../menu/Menu"
import { Logo } from "../Logo.jsx/Logo"
import { SideBarController } from "./SideBarController"
import {useState} from "react"


export const SideBar = () => {
    const [isShow,setIsShow] = useState(true);
        const handlerShow = () => {
            setIsShow(prev => !prev) 
        }
    return (
        <aside className={isShow ? css.sidebar : css.sidebarHide}>
        
        <SideBarController
            isShow = {isShow}
            handlerShow = {handlerShow}
        />
        <Logo/>
        <Menu />
         
        </aside>
    )
}