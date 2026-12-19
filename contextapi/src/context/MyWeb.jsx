import { createContext, useState } from "react";

export let myShop = createContext();


export const MyShopContextProvider = ({ children }) => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  return <myShop.Provider value={{isCartOpen,setIsCartOpen,setCartItems,cartItems}}>{children}</myShop.Provider>;
};
