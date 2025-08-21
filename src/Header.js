import React, { useContext } from 'react'
import { Link } from 'react-router-dom'

import './Header.css'
import { cartContext } from './CartContext';

export default function Header() {
    const { cartItems } = useContext(cartContext);
    return (
        <>
            {/* <nav>
                <Link to="/">Home |</Link>
                <Link to="/products">Products |</Link>
                <Link to="/users">Users</Link>
            </nav> */}
            <nav className="navbar navbar-expand-lg navbar-light bg-light custom-navbar">
                <div className="container-fluid">
                    <Link className="navbar-brand" to="/">📚 <strong>e-Books</strong></Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse justify-content-end" id="navbarSupportedContent" >
                        <ul className="navbar-nav mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link className="nav-link active" aria-current="page" to="/" ><i className="bi bi-house-door"></i>Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/users"><i className="bi bi-people"></i>Users</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/books"><i className="bi bi-book"></i>Books</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/carts">🛒
                                    {cartItems.length > 0 && (
                                        <span className="badge bg-danger position-absolute top-3 start-90 translate-middle">
                                            {cartItems.length}
                                        </span>
                                    )}</Link>

                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

        </>
    )
}