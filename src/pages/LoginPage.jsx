import React from 'react';
import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router';

function LoginPage(props) {

      
        const [formData, setFormData]=useState({
            email:'',
            password:''
           
        });
        const [errors, setErrors]=useState({})
       

        const navigate = useNavigate();
       

        //get data from local storage
        const userEmail=localStorage.getItem('user-email')
        const userPassword=localStorage.getItem('user-password')
        // console.log("local storage object: ",localStorage)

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
                errors.email="Email is required."
             }
            else if(data.email!==userEmail){
                errors.email='Not a registered Email'
                //   console.log('errors.email:', errors.email);
            }
            //  else if(^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$ test(data.email))
            else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(data.email)){
            errors.email='Invalide Email format'
            }
            

            if(data.password.trim()===''){
                errors.password="Password is required."
            }else if(data.password!==userPassword){
                errors.password='Invalid Password'
            }
           
            return errors;
        }
        const handleSubmit=(e)=>{
            e.preventDefault()
            const newErrors=validateData(formData);
            setErrors(newErrors)
            if(Object.keys(newErrors).length===0){
                 alert("Form submitted successfully")
            console.log("Form data received",formData)
                handleReset();
                navigate('/dashboard');
            }
            else{
             alert("Errors Occured while form submission")
            console.log("Errors occured",newErrors)
            
            }
            
        }
    
    
        const handleReset=()=>{
            setFormData({
                email:'',
                password:''
              
            });
            setErrors({})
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
                    onChange={handleChange} />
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
                <div className='buttons'>
                     <button type='reset'>Reset</button>
                    <button type='submit'>Login</button>
                </div>
                <div className='logout-link'>
                {errors.email === 'Not a registered Email' && <h3>Click here to get Registered!!! 
                    <Link to='/signin'>Register</Link></h3>}
                </div>
            </form>
        </div>
    );
}

export default LoginPage;