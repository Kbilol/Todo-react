
import css from "./DarkScreen.module.css"

export const DarkScreen = ({ children }) => {
    return (
        <div className= { css.screen }>
            { children }
        </div>
    )
}