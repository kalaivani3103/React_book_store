import React, { useContext } from 'react'
import { cartContext } from './CartContext'
import { Link, Outlet } from 'react-router-dom'

// d-flex makes the child element horizantlly
export default function Book({ bookDetails }) {
    const { addToCart } = useContext(cartContext);
    return (
        <>
            <div className="col-sm-4 mb-4">
                <div className="card h-100">
                    {/* <img src={bookDetails.image} className='card-image-top d-block mx-auto' style={{ width: '100%', height: '60%', objectFit: 'cover', overflow: 'hidden' }} alt={bookDetails.name} /> */}
                    <div style={{ height: '300px', overflow: 'hidden' }}>
                        <img
                            src={bookDetails.image}
                            className="card-img-top"
                            alt={bookDetails.name}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    </div>
                    <div className="card-body d-flex flex-column justify-content-between">
                        <h5 className="card-title text-center fw-bold">{bookDetails.name}</h5>
                        <p className="card-text mb-1"><strong>ID:</strong> {bookDetails.id}</p>
                        <p className="card-text mb-1"><strong>Price:</strong> ₹{bookDetails.price.toLocaleString('en-IN')}</p>
                        <div className="d-flex justify-content-between align-items-center">
                            {bookDetails.inventory === 0 ? (<p className="card-text mb-0 text-danger"><strong>Out of Stock!</strong></p>)
                                : (<p className="card-text mb-0"><strong>Inventory:</strong>{" "}<span className="badge bg-success">{bookDetails.inventory}</span> </p>)}
                            <span className="badge bg-warning text-dark">
                                ⭐ {bookDetails.rating} / 5
                            </span>
                        </div>
                        {/* <p className="card-text mt-2" style={{ fontSize: '0.9rem', color: '#555' }}>
                            {bookDetails.description}
                        </p> */}
                    </div>
                    <nav>
                        <div className="card-footer d-flex justify-content-around">
                            <button className="btn btn-primary me-3" onClick={() => addToCart(bookDetails)} disabled={bookDetails.quantity >= bookDetails.inventory}>
                                <i className="bi bi-cart-plus"></i> Add to Cart
                            </button>
                            <button className="btn btn-outline-secondary">
                                <Link to={`/books/${bookDetails.id}`} className="text-decoration-none text-dark">
                                    MoreInfo
                                </Link>
                            </button>
                        </div>
                    </nav>
                    <Outlet />
                </div>
            </div>

        </>
    )
}