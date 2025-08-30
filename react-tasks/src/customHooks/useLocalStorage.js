import { useState } from "react";

export function useLocalStorage(key) {
    if(typeof key !== 'string'){
        throw new Error("Key must be a string");
    }
    const [value, setValue ] = useState(() => localStorage.getItem(key))

    function setItem(newValue){
        localStorage.setItem(key, newValue)
        setValue(newValue)
    }

    function removeItem(){
        localStorage.removeItem(key)
        setValue(null)
    }

    return [value, { setItem, removeItem }]
}