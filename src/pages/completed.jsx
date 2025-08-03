import { TodoList } from "../components/todoList/TodoList";
import React, { UseContext } from "react";
import { Context } from "../context/Data-prodiver";

export const Completed = () => {
    const {todoList,setTodoList} = React.useContext(Context);
    const filtered = todoList.filter(item => item.completed === true)
    return(
        <>
            <TodoList todoList = { filtered } setTodoList = { setTodoList } />
        </>
    )
}