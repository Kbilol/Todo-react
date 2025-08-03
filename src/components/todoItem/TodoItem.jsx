import { useState } from "react"
import { TodoController } from "../TodoController"

import css from "./TodoItem.module.css"
import { DarkScreen } from "../darkScreen/DarkScreen"
import { DetailTodo } from "../detailTodo/DetailTodo"

export const TodoItem = ({ todo, setTodoList }) => {

    const [ isShowDetailTodo, setIsShowDetailTodo ] = useState(false)

    return (
        <>
            { 
                isShowDetailTodo 
                &&  
                (
                <DarkScreen>
                    <DetailTodo todo = { todo } setIsShowDetailTodo = { setIsShowDetailTodo } setTodoList = { setTodoList } />
                </DarkScreen> 
                )
            }

            <li className = { css.item } onClick= { () => setIsShowDetailTodo(prev => !prev) } >
                { todo.title } 
                { todo.description }
                <TodoController todo = { todo } setTodoList = { setTodoList } />

                
            </li>
        </>
    )
}
