// Cart.js
import React, { useContext } from 'react';
import { cartContext } from './CartContext';

export default function Cart() {
    const { cartItems, addToCart, removeFromCart, deleteFromCart, totalPrice } = useContext(cartContext);

    return (
        <div className="container mt-4">
            <h2 className="mb-4">Your Cart</h2>
            {cartItems.length === 0 ? (
                <p className="text-muted">Your cart is empty.</p>
            ) : (
                <>
                    <div className="table-responsive">
                        <table className="table table-bordered table-striped align-middle text-center">
                            <thead className="table-primary text-center">
                                <tr>
                                    <th>Image</th>
                                    <th>Book Name</th>
                                    <th>Price</th>
                                    <th>Quantity</th>
                                    <th>Subtotal</th>
                                    <th>Delete Cart Item</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cartItems.map((book, index) => (
                                    <tr key={index}>
                                        <td>
                                            <img
                                                src={book.image}
                                                alt={book.name}
                                                style={{ height: "100px", objectFit: "cover" }}
                                            />
                                        </td>
                                        <td className="text-start">{book.name}</td>
                                        <td>₹{book.price}</td>
                                        <td>
                                            <div className="d-flex justify-content-around align-items-center gap-1">
                                                <button className="btn btn-sm btn-success" onClick={() => addToCart(book)} disabled={book.quantity >= book.inventory}>
                                                    <i className="bi bi-plus"></i>
                                                </button>
                                                <p className="mb-0">{book.quantity}</p>
                                                {book.quantity === 1 ? (<button className="btn btn-sm btn-danger" onClick={() => deleteFromCart(book.id)}>
                                                    <i className="bi bi-trash"></i>
                                                </button>) : (<button className="btn btn-sm btn-danger" onClick={() => removeFromCart(book.id)}>
                                                    <i className="bi bi-dash"></i>
                                                </button>)}
                                            </div>
                                        </td>
                                        <td>₹{(book.price * book.quantity).toFixed(2)}</td>
                                        <td><button className="btn btn-sm btn-danger" onClick={() => deleteFromCart(book.id)}>
                                            <i className="bi bi-trash"></i>
                                        </button></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="mt-4 text-end">
                        <h4>
                            Total Amount: ₹
                            {totalPrice.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                        </h4>
                    </div>
                </>
            )}
        </div>

        // <div className="container mt-4">
        //     <h2 className="mb-4">Your Cart</h2>
        //     {cartItems.length === 0 ? (
        //         <p className="text-muted">Your cart is empty.</p>
        //     ) : (
        //         <>
        //             <div className="row">
        //                 {cartItems.map((book, index) => (
        //                     <div className="col-sm-4 mb-4" key={index}>
        //                         <div className="card h-100 text-center">
        //                             <img src={book.image} className="card-image-top d-block mx-auto" width="50%" height="80%" alt={book.name} />
        //                             <div className="card-body">
        //                                 <h5 className="card-title text-start">{book.name}</h5>
        //                                 <p className="card-text text-start">Price: {book.price}</p>
        // <div className="d-flex justify-content-around align-items-center">
        //     <button className="btn btn-sm btn-success" onClick={() => addToCart(book)} disabled={book.quantity >= book.inventory}>
        //         <i className="bi bi-plus"></i>
        //     </button>
        //     <p className="card-text text-center">{book.quantity}</p>
        //     {book.quantity === 1 ? (<button className="btn btn-sm btn-danger" onClick={() => deleteFromCart(book.id)}>
        //         <i className="bi bi-trash"></i>
        //     </button>) : (<button className="btn btn-sm btn-danger" onClick={() => removeFromCart(book.id)}>
        //         <i className="bi bi-dash"></i>
        //     </button>)}
        // </div>
        //                             </div>
        //                         </div>
        //                     </div>
        //                 ))}
        //             </div>
        //             <div className="mt-4 text-end">
        //                 <h4>Total Amount: ₹{totalPrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</h4>
        //             </div>
        //         </>
        //     )}
        // </div>

    );
};

