import { BookOpenCheck } from "lucide-react"
import css from "./Logo.module.css"
export const Logo = () => {
    return(
        <div className={css.logo}>
            <BookOpenCheck />
        </div>
    )
}