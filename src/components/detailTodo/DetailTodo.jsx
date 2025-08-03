
import { X } from "lucide-react"
import css from "./DetailTodo.module.css"

import { EditTodo } from "../editTodo/EditTodo"

export const DetailTodo = ({ todo, setIsShowDetailTodo,setTodoList }) => {
    return (
        <div className = { css.window }>
            <button className= {css.window__close} onClick={ () => setIsShowDetailTodo(prev => !prev) }>
                <X />
            </button>
            <EditTodo todo={todo} setTodoList={setTodoList} />
            
        </div>
    )
}