import { PencilLine, Trash } from "lucide-react"
import { Dropdown } from "./dropdown/Dropdown"
import { EditTodo } from "./editTodo/EditTodo"

import css from "./TodoController.module.css"
import { CheckBox } from "./checkbox/CheckBox"


export const TodoController = ({ todo, setTodoList }) => {


    const handlerChangeCompleted = () => {
        setTodoList(prev => 
            prev.map(item =>
                item.id === todo.id ? { ...item, completed: !item.completed } : item
            )
        )
    }

    const handlerDeleteTodo = () => {
        setTodoList(prev => 
            prev.filter(item =>
                item.id !== todo.id
            )
        )
    }

    return (
        <div className= { css.controller }>

            {/* <div className = { css.controller__competed }>
                <input 
                    id={`completed-${todo.id}`}
                    type="checkbox" 
                    checked = { todo.completed } 
                    onChange = { handlerChangeCompleted }
                />
                <label htmlFor={`completed-${todo.id}`}></label>
            </div> */}
            <CheckBox 
            id = {todo.id}
             completed = {todo.completed}
             handlerChangeCompleted = {handlerChangeCompleted}
             name = "completed" //исправления ошибки
             />

            <div className = { css.controller__manage }>
                {/* <Dropdown title = { <PencilLine /> }>
                    <EditTodo todo={todo} setTodoList={setTodoList} />
                </Dropdown> */}
                <PencilLine/>
                <button onClick = { handlerDeleteTodo }>
                    <Trash />
                </button>
            </div>




            
        </div>
    )
}