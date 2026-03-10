import React, { useEffect } from 'react';
import Cookies from 'js-cookie';
import { useNavigate } from 'react-router-dom';

const AdminProtectedRoute = (props) => {
    const { Component } = props
    const navigate = useNavigate()
    useEffect(() => {
        const adminToken = localStorage.get('adminJwtToken')
        if (!adminToken) {
            navigate('/login')
        }
    })
    return <Component />

};

export default AdminProtectedRoute;
