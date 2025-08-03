import { useState } from "react"



export const Search = (props) => {
    console.log(props.search)
    return (
        <section>
            
            <form>
                <input
                 type="text"
                    value = { props.search }
                  placeholder="Поиск" 
                  onChange = {props.handlerSearch}
                  />
                <button>Поиск</button>
            </form>
        </section>
    )
}