import React from 'react';
import { Navigate, useNavigate } from 'react-router-dom';

function ProtectedRoutes({children, allowedRoles}) {
    const role=localStorage.getItem('user-role').toLowerCase();
    // console.log("role",role)
    const navigate=useNavigate();
    if(!role){
        alert("No role found, you have to register first");
        navigate('/login')
        // <Navigate to='/login' replace></Navigate>
        return
    }
    if(!allowedRoles.includes(role)){
        <Navigate to='/signin' replace></Navigate>
        // navigate('/login')
        return
    }


    return children
}

export default ProtectedRoutes;