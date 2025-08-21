
import React from 'react'
import { Route, Routes } from 'react-router-dom';
import Home from './Home';
import Users from './Users';
import Books from './Books';
import NotFound from './NotFound';
import Header from './Header';
import Cart from './Cart';
import { CartProvider } from './CartContext';
import UserDetails from './UserDetails';
import BookDetails from './BookDetails';
//wrapping cartProvider functions to share the cart data entire that app
function App() {
  return (
    <>
      <CartProvider>
        <Header />
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/users" element={<Users />}></Route>
          <Route path="/users/:id" element={<UserDetails />} />
          <Route path="/books" element={<Books />}></Route>
          <Route path="/books/:id" element={<BookDetails/>}/>
          <Route path="/carts" element={<Cart />}></Route>
          <Route path="*" element={<NotFound />}></Route>
        </Routes>
      </CartProvider>

    </>
  );
}

export default App;
