import { TodoItem } from "../todoItem/TodoItem";

import css from "./TodoList.module.css"



export const TodoList = ({ todoList, setTodoList }) => {
    

    return (
        <ul className = { css.list }>
            {
                todoList.length > 0
                ?
                todoList.map(
                    (todo) =>
                //     !todo.completed
                // ?
                <TodoItem key = { todo.id } todo = { todo } setTodoList = { setTodoList } />
            
                // :
                // <></>
                )
                :
                <li>Тут пока нету заданий</li>
            }
        </ul>
    )
}