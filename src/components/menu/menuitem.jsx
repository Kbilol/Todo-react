
import { NavLink } from "react-router-dom"
import css from "./Menuitem.module.css"

export const MenuItem = ({name,current,title,icon,Action}) => {
    return(
            <li>
             <NavLink 
                className={`
                    ${current == name ? css.menu__item_active : css.menu__item}
                `}

            
                
                 to={name}
                 name = { name }
                 onClick={(e) => Action(e)}
             >
                 
                {icon} {title}
                </NavLink>
            </li>
    )
}