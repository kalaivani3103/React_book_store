import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import './Users.css'
import { Link, Outlet } from 'react-router-dom'
//import manually react-hook-form

const BASE_URL = "http://localhost:8080/users"

export default function Users() {
    const { register, handleSubmit, setValue,watch, formState: { errors } } = useForm()

    const [searchTerm, setSearchTerm] = useState('');


    const [users, setUsers] = useState([])

    const password = watch('userPassword');

    const [updateUserId, setUserId] = useState(null)

    const fetchusers = async () => {
        try {
            const response = await axios.get(BASE_URL)
            setUsers(response.data)
        } catch (error) {
            console.error("Error fetching data", error)
        }
    }
    //whenever we have fetch the new record after updating deleting that's only we used common method above. 
    useEffect(() => {
        fetchusers()
    }, [])

    //store data
    const onuserFormSubmit = async (formDataObj) => {
        try {
            if (updateUserId) {
                const userResponse = await axios.put(`${BASE_URL}/${updateUserId}`, formDataObj);
                setUserId(null);
                console.log("Data successfully updated", userResponse.data)
            } else {
                const userResponse = await axios.post(BASE_URL, formDataObj);
                console.log("Data successfully stored", userResponse.data)
            }
            fetchusers()
        } catch (error) {
            console.error("Error while storing/updating the data using JSON server", error)
        }
    }

    const handleEdit = (user) => {
        setUserId(user.id);
        setValue('userName', user.userName);
        setValue('userEmail', user.userEmail);
        setValue('userPhone', user.userPhone);
        setValue('userAddress', user.userAddress);
        setValue('userPassword', user.userPassword);
        setValue('userConfirmPassword', user.userConfirmPassword);
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`${BASE_URL}/${id}`);
            fetchusers();
        } catch (error) {
            console.error("Error deleting user", error);
        }
    };

    const filteredUsers = users.filter(user =>
        user.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.userEmail.toLowerCase().includes(searchTerm.toLowerCase())
    );


    //username using register function. normal pattern //i and start ^ and end $ like /^ $/i and inside /^[inside any]$/i
    return (
        <>

            <div className='container mt-4'>
                <div class='row'>
                    <div className='col-sm-4'>
                        <form onSubmit={handleSubmit(onuserFormSubmit)}>
                            <div className='row mb-2'>
                                <label className='col-sm-5 col-form-label'>UserName:</label>
                                <div className='col-sm-6'>
                                    <input className='form-control' {...register('userName', {
                                        required: 'UserName is required',
                                        minLength: {
                                            value: 5,
                                            message: 'UserName must be at least 5 characters',
                                        },
                                        maxLength: {
                                            value: 15,
                                            message: 'UserName must be at most 15 characters',
                                        },
                                    })}
                                    />
                                    {errors.userName && (<p className='text text-danger'>* {errors.userName.message}</p>)}
                                </div>

                            </div>
                            {/* {errors.userName?.type === "required" && <p className='text text-danger'>* UserName is required</p>}
                            {errors.userName?.type === "pattern" && <p className='text text-danger'>* UserName is Invlaid, It should between 5 to 15 characters</p>} */}
                            <div className='row mb-2'>
                                <label className='col-sm-5 col-form-label'>Email:</label>
                                <div className='col-sm-6'><input className='form-control' type='email' {...register('userEmail', {
                                    required: 'Email is required',
                                    pattern: {
                                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                        message: 'Invalid email address',
                                    },
                                })}
                                />
                                    {errors.userEmail && (<p className='text text-danger'>* {errors.userEmail.message}</p>)} </div>
                            </div>
                            <div className='row mb-2'>
                                <label className='col-sm-5 col-form-label'>Phone Number:</label>
                                <div className='col-sm-6'><input className='form-control'  {...register('userPhone')} /></div>
                            </div>
                            <div className='row mb-2'>
                                <label className='col-sm-5 col-form-label'>Address:</label>
                                <div className='col-sm-6'><input className='form-control'  {...register('userAddress')} /></div>
                            </div>
                            <div className='row mb-2'>
                                <label className='col-sm-5 col-form-label'>Password:</label>
                                <div className='col-sm-6'><input className='form-control' type='password' {...register('userPassword', {
                                    required: 'Password is required',
                                    minLength: {
                                        value: 8,
                                        message: 'Password must be at least 8 characters',
                                    },
                                    pattern: {
                                        value: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,
                                        message: 'Password must contain letters and numbers',
                                    },
                                })} />
                                    {errors.userPassword && (
                                        <p className='text text-danger'>* {errors.userPassword.message}</p>
                                    )}
                                </div>
                            </div>
                            <div className='row mb-2'>
                                <label className='col-sm-5 col-form-label'>ConfirmPassword:</label>
                                <div className='col-sm-6'><input className='form-control' type='password' {...register('userConfirmPassword', {
                                    required: 'Confirm Password is required',
                                    validate: (value) =>
                                        value === password || 'Passwords does not match',
                                })}
                                />
                                    {errors.userConfirmPassword && (
                                        <p className='text text-danger'>* {errors.userConfirmPassword.message}</p>
                                    )}
                                </div>
                            </div>
                            <div className='row mb-3'>
                                <div className='col-sm-5'></div>
                                {updateUserId ? (<div className='col-sm-6 mt-3'><button className='btn btn-primary ' type='submit' name='submit'>Update User</button></div>)
                                    : (<div className='col-sm-6 mt-3'><button className='btn btn-primary ' type='submit' name='submit'>Register</button></div>)}
                            </div>
                        </form>
                    </div>
                    <div className="col-sm-8">

                        <div className="mb-3">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search name (or) email"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        <nav>
                            <table className='table table-striped table-bordered'>
                                <thead className='table-primary text-center'>
                                    <tr>
                                        <th>User ID</th>
                                        <th>User Name</th>
                                        <th>User Email</th>
                                        <th>User Phone</th>
                                        <th>User Address</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {/* colSpan="4" //Ensures the message spans all columns. */}
                                    {filteredUsers.length === 0 ? (<tr><td colSpan="6" className="text-center text-muted">No users found.</td></tr>) :
                                        (filteredUsers.map(user => <tr key={user.id}>
                                            <td><Link to={`/users/${user.id}`}>{user.id}</Link></td>
                                            <td>{user.userName}</td>
                                            <td>{user.userEmail}</td>
                                            <td>{user.userPhone}</td>
                                            <td>{user.userAddress}</td>
                                            <td className='text-center'>
                                                <button type='button' className='btn btn-info me-3' onClick={() => handleEdit(user)}><i className='bi bi-pencil-square'></i></button>
                                                <button type='button' className='btn btn-danger' onClick={() => handleDelete(user.id)}><i className='bi bi-trash'></i></button>
                                            </td>
                                        </tr>))}
                                </tbody>
                            </table>
                        </nav>
                        <Outlet />
                    </div>
                </div>
            </div>
        </>
    )
}