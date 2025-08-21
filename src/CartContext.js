// CartContext.js
import React, { createContext, useMemo, useState } from 'react';

export const cartContext = createContext();

//we can give the cart data in any js file using below functionality this is redux concept

// const BASE_URL_Books = "http://localhost:8080/books";
// const BASE_URL_Carts = "http://localhost:8080/carts";
export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    // const [books, setBooks] = useState([])
    // const [carts, setCarts] = useState([])
    // const fetchcarts= async () => {
    //     try {
    //         const response = await axios.get(BASE_URL_Carts)
    //         setCarts(response.data)
    //     } catch (error) {
    //         console.error("Error fetching data", error)
    //     }
    // }
    // //whenever we have fetch the new record after updating deleting that's only we used common method above. 
    // useEffect(() => {
    //     fetchcarts()
    // }, [])

    const addToCart = (book) => {
        if (book.inventory <= 0) {
            alert("Out of stock!");
            return;
        }
        // Reduce inventory in db.json
        try {
            setCartItems((prevItems) => {
                const existingItem = prevItems.find(item => item.id === book.id);
                if (existingItem) {
                    if (existingItem.quantity < existingItem.inventory) {
                        return prevItems.map(item =>
                            item.id === book.id ? { ...item, quantity: item.quantity + 1 } : item
                        );
                    } else {
                        alert("Out of Stock...");
                        return prevItems;
                    }
                } else {
                    return [...prevItems, { ...book, quantity: 1 }];
                }
            });
            // await axios.patch(`${BASE_URL_Books}/${book.id}`, {
            //     inventory: book.inventory - 1
            // });
        } catch (error) {
            console.error("Failed to update inventory:", error);
            alert("Error updating inventory.");

        }
    };
    const removeFromCart = (bookId) => {
        setCartItems((prevItems) => {
            const existingItem = prevItems.find(item => item.id === bookId);
            if (existingItem.quantity === 1) { //removed single quantity book in that list
                return prevItems.filter(item => item.id !== bookId);
            } else {//remove number of quantity book in that list
                return prevItems.map(item =>
                    item.id === bookId ? { ...item, quantity: item.quantity - 1 } : item
                );
            }
        });
        // setBooks(prevProducts =>
        //     prevProducts.map(p =>
        //         p.id === books.id ? { ...p, inventory: p.inventory - 1 } : p
        //     )
        // );
    };
    const deleteFromCart = (bookId) => {
        setCartItems(prevItems => prevItems.filter(item => item.id !== bookId));
    };

    const totalPrice = useMemo(() => {
        return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
    }, [cartItems]);



    return (
        <cartContext.Provider value={{ cartItems, addToCart, removeFromCart, deleteFromCart, totalPrice }}>
            {children}
        </cartContext.Provider>
    );
};
