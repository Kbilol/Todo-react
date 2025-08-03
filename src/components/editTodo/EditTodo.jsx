import { useState } from "react";
import css from "./EditTodo.module.css"
import { CheckBox } from "../checkbox/CheckBox";

export const EditTodo = ({ todo, setTodoList }) => {

    const [ form, setForm ] = useState({
        title: todo.title,
        description: todo.description,
        completed: todo.completed
    }) 

    const setState = (e) => {
        const key = e.target.name;
        const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
        console.log(key,value);
        if(value == "on"){
            value = "off"
        }else if (value == "off") {
            value = "on"
        }
        
        setForm(prev => ( 
            {
                ...prev,
                [key]: value
            } 
        ))
    }

    const handlerOnSubmit = (e) => {
        e.preventDefault();

        setTodoList(prev =>
            prev.map(item =>
                item.id === todo.id
                    ? { ...item, ...form }
                    : item
            )
        );
    }

    return (
        <form onSubmit = { handlerOnSubmit } className = {css.form}>
            <h1>Изменить задания: {todo.title}</h1>
            <input type="text" name = "title" 
            onChange = { (e) => setState(e) } 
            value = { form.title }
            />
            <textarea name="description"
                onChange = { (e) => setState(e) }
                value = { form.description }
            >

            </textarea>
            {/* <div className={css.form__completed}>
                <input 
                    type="checkbox" 
                    name = "completed" 
                    onChange = { (e) => setState(e) } 
                    checked={ form.completed }
                    id="FORM_COMPLETED_CHECKBOX"
                />
                <label htmlFor="">
                    Выполнено ?
                </label>
            </div> */}

            <CheckBox
            id = "FORM_COMPLETED_CHECKBOX"
            completed={form.completed}
            handlerChangeCompleted={(e) => setState(e)}
            labelText = "Выполнено?"
            />
            
            <button type = "submit">Изменить задание</button>
        </form>
    )
}