import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { cartContext } from './CartContext';

const BASE_URL = "http://localhost:8080/books";

export default function BookDetails() {
    const { id } = useParams();
    const [book, setBook] = useState(null);
    const { addToCart } = useContext(cartContext);

    useEffect(() => {
        const fetchBook = async () => {
            try {
                const response = await axios.get(`${BASE_URL}/${id}`);
                setBook(response.data);
            } catch (error) {
                console.error("Error fetching book details:", error);
            }
        };
        fetchBook();
    }, [id]);

    if (!book) return <p>Loading book details...</p>;

    return (
        <>
            <div className="container mt-4">
                <div className="row">
                    <div className="col-md-5">
                        <img src={book.image} className='card-image-top d-block mx-auto' width={'50%'} height={'80%'} alt={book.name} />
                    </div>
                    <div className="col-md-7">
                        <h3>{book.name}</h3>
                        <p><strong>ID:</strong> {book.id}</p>
                        <p><strong>Price:</strong> ₹{book.price.toLocaleString('en-IN')}</p>
                        <p><strong>Inventory:</strong> {book.inventory}</p>
                        <p><strong>Description:</strong> {book.description}</p>
                        <p><strong>Rating:</strong> ⭐ {book.rating} / 5</p>
                        <button className="btn btn-primary me-3" onClick={() => addToCart(book)} disabled={book.quantity >= book.inventory}>
                            <i className="bi bi-cart-plus"></i> Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}
