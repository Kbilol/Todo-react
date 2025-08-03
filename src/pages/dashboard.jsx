import React, { useContext, useState } from "react";
import {todos} from "../data/todos"
import { TodoList } from "../components/todoList/TodoList";

import { CreateTodo } from "../components/createTodo/CreateTodo"
import { Context } from "../context/Data-prodiver";

export const DashboardPage = () => {

    //  const [ todoList, setTodoList ] = useState(todos);

    const {todoList,setTodoList} = React.useContext(Context);
    const filtered = todoList.filter(item => item.completed === false)

    return (
        <>
        
        
        <TodoList todoList = { filtered } setTodoList = { setTodoList } />
         
        <CreateTodo todoList = { todoList } setTodoList = { setTodoList } />
        
       
        
        </>
         )
      }