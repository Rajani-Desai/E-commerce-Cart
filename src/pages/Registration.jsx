import React, { useState } from 'react';
import '../styles/Form.css';
import { Navigate, useNavigate } from 'react-router';

function Registration(props) {
    
    const [formData, setFormData]=useState({
        email:'',
        password:'',
        role:''
    });
    const [errors, setErrors]=useState({});
    const navigate = useNavigate();
     
    const handleChange=(e)=>{
        const{name, value}=e.target;
        setFormData({
            ...formData,
            [name]:value
        })
    }

    const validateData=(data)=>{
        const errors={};
        
        if(data.email.trim()===''){
            errors.email="Email is required.";
        }
        else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(data.email)){
            errors.email='Invalide Email format'
        }
        //  else if(^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$ test(data.email))

        if(data.password ===''){
            errors.password="Password is required.";
        }else if(data.password.length < 6){
            errors.password='Password must be ateast 6 char long';  
        }

        if(data.role.trim()===''){
            errors.role="Role is required"
        }
            
        return errors;
    }
    
    const handleSubmit=(e)=>{
        e.preventDefault();
        const newErrors=validateData(formData);
        setErrors(newErrors)
        if(Object.keys(newErrors).length===0){
             alert("Form submitted successfully")
            console.log("Form data received",formData)

            localStorage.setItem('user-email',formData.email);
            localStorage.setItem('user-password',formData.password);
            localStorage.setItem('user-role',formData.role);
            handleReset();
            navigate('/login')
        }
        else{
            alert("Errors Occured while form submission")
            console.log("Errors occured",newErrors)
        }
        
    }
   
    const handleReset=()=>{
        setFormData({
            email:'',
            password:'',
            role:''
        })
        setErrors({});
    }
    return (
        <div className='form-div'>
            <form action="" onSubmit={handleSubmit} onReset={handleReset}>
                <div className='field'>
                    <label htmlFor="email">Email:</label>
                    <input type='email'
                    id='email'
                    name='email'
                    value={formData.email}
                    onChange={handleChange}
                    />
                </div>
                {errors.email &&(<span>{errors.email}</span>)}
                <div className='field'>
                    <label htmlFor="password">Password:</label>
                    <input type='password'
                    id='password'
                    name='password'
                    value={formData.password}
                    onChange={handleChange}
                    />
                </div>
                {errors.password &&(<span>{errors.password}</span>)}
                 <div className='field'>
                    <label htmlFor="role">Role:</label>
                    <input type='role'
                    id='role'
                    name='role'
                    value={formData.role}
                    onChange={handleChange}
                    />
                </div>
                {errors.role &&(<span>{errors.role}</span>)}
                <div className='buttons'>
                     <button type='reset'>Reset</button>
                    <button type='submit'>Sign In</button>
                </div>
            </form>
            
        </div>
    );
}

export default Registration;