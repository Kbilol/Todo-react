import css from "./CheckBox.module.css"


export const CheckBox = ({id,completed,handlerChangeCompleted,LabelText= ""}
    
) => {
    return(
    <div className = { css.checkbox }>
    <input 
        id={`completed-${id}`}
        type="checkbox" 
        checked = {completed } 
        onChange = { handlerChangeCompleted }
    />
    <label htmlFor={`completed-${id}`}></label>
  </div>
    )
}