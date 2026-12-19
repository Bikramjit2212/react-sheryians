import { createContext, useState } from "react";

// this is how u setup the blank global store to store the data
export const MyStore = createContext()



export const ContextProvider = ({children})=>{
    const [centralValue, setCentralValue] = useState("from context")
    const [cartItems, setCartItems] = useState([])

    return <MyStore.Provider value={{centralValue, cartItems, setCartItems}}>
        {children}
    </MyStore.Provider>
}