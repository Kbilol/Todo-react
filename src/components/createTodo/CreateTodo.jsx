import { useState } from "react"
import { Dropdown } from "../dropdown/Dropdown";
import { Plus } from "lucide-react";

import css from "./CreateTodo.module.css"

export const CreateTodo = ({ todoList, setTodoList }) => {

    const [ form, setForm ] = useState({
        title: "",
        description: ""
    })

    const setState = (e) => {
        const key = e.target.name;
        const value = e.target.value;
        
        setForm(prev => ( 
            {
                ...prev,
                [key]: value
            } 
        ))
    }

    const handlerOnSubmit = (e) => {
        e.preventDefault()

        setTodoList(prev => (
            [ ...prev, { ...form, completed: false, id: todoList.length + 1 }]
        ))
    }

    return (
        <Dropdown title =  { <Plus /> }>
            <form className = { css.createTodo }  onSubmit = { handlerOnSubmit }>
                <h2>Добавить новое задание</h2>
                <input placeholder="Название задания" type="text" name = "title" value = { form.title } onChange = { (e) => setState(e) } />
                <textarea name = "description"
                    onChange = { (e) => setState(e) }
                    value = { form.description }
                    placeholder="Описание задания"
                >
                    
                </textarea>
                <button type = "submit">Добавить задание</button> 
            </form>
        </Dropdown>
    )
}