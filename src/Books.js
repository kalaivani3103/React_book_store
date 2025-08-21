import React, { useEffect, useState } from 'react'
import Book from './Book'
import axios from 'axios'

const BASE_URL = "http://localhost:8080/books"
export default function Books() {
    const [books, setBooks] = useState([])
    const [searchTerm, setSearchTerm] = useState('');

    const filteredBooks = books.filter(book =>
        book.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const fetchusers = async () => {
        try {
            const response = await axios.get(BASE_URL)
            setBooks(response.data)
        } catch (error) {
            console.error("Error fetching data", error)
        }
    }
    //whenever we have fetch the new record after updating deleting that's only we used common method above. 
    useEffect(() => {
        fetchusers()
    }, [])

    return (
        <>
            <div className='container mt-4 col-md-10'>
                <h2 className='text-center mb-4'>📚 Book Store</h2>
                <div className="mb-3">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search books"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className='row'>
                    {filteredBooks.length === 0 ? (
                        <p className="text-muted text-center">No books found.</p>
                    ) : (
                        filteredBooks.map(book => (<Book key={book.id} bookDetails={book} />))

                    )}
                </div>
            </div>
        </>
    )
}