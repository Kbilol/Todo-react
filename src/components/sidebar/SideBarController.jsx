import { Columns2, X } from "lucide-react"
import css from "./SideBar.module.css"

export const SideBarController = ({isShow,handlerShow}) => {
    
    return(
        <div className = {css.sideController}>
            <button
            className={css.SideBarController__toggle}
            onClick = {handlerShow}
            >
                {
                    isShow
                    ?
                    <X />
                    :
                    <Columns2 />
                }
                
                
            </button>
        </div>
    )
}