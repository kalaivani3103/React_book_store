import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function UserDetail() {
    const { id } = useParams(); // Get the user ID from the URL
    const [user, setUser] = useState(null);

    useEffect(() => {
        // Replace with your actual API endpoint
        axios.get(`http://localhost:8080/users/${id}`)
            .then((response) => {
                setUser(response.data);
            })
            .catch((error) => {
                console.error("Error fetching user details:", error);
            });
    }, [id]);

    if (!user) {
        return <div className="text-center mt-5">Loading user details...</div>;
    }

    return (
        <>

            <div className="container mt-5">
                <div className="card mx-auto" style={{ maxWidth: '500px' }}>
                    <div className="card-header bg-primary text-white text-center">
                        <h4>User Details</h4>
                    </div>
                    <div className="card-body">
                        <p> User ID: {user.id}</p>
                        <p><strong>User Name:</strong> {user.userName}</p>
                        <p><strong>Email:</strong> {user.userEmail}</p>
                        <p><strong>Phone Number:</strong> {user.userPhone}</p>
                        <p><strong>Address:</strong> {user.userAddress}</p>
                        <p><strong>Password:</strong> {user.userPassword}</p>
                    </div>
                    <div className="card-footer text-center">
                        <a href="/users" className="btn btn-secondary">Back to Users</a>
                    </div>
                </div>
            </div>
        </>
    )
}