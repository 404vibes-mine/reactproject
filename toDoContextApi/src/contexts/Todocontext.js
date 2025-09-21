import { createContext, useContext } from "react";

export const Todocontext = createContext({
    todos : [
        {
            id : 1,
            todo : " first todo  ",
            completed : false,
        }
    ],
    addtodo : (todo)=>{},
    updatetodo : (id,  todo ) =>{},
    deletetodo: (id)=>{},
    toggletodo:(id)=>{},
})

export const Usetodo = ()=>{
    return useContext(Todocontext)
}

export const Todoprovider = Todocontext.Provider