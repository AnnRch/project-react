import React, {useState, useEffect} from 'react';
import { Link } from "react-router-dom";
import { useParams } from 'react-router-dom';
import './AddClient.css';
import { jwtDecode } from 'jwt-decode';
import * as yup from 'yup';


function UpdateAdminForm(){

    const passwordSchema = yup.string()
        .required("Password is required")
        .min(4,"Password must be at least 4 symbols")
        .matches(/[a-z]/,"Password must contain at least one lowercase letter");
    
        const phoneSchema = yup.string()
        .required("Phone number is required")
        .matches(/^[0-9-]+$/,"Phone number is not valid");
    
        const schema = yup.object().shape({
            name: yup.string().required("Name is required"),
            email: yup.string().email("Invalid email").required("Email is required"),
            password: passwordSchema,
            phone: phoneSchema,
            gender: yup.string()
            .oneOf(['F','M'], 'Gender must be either "F" or "M"')
            .required("Gender is required"),
            whatsApp: phoneSchema
        });

    const {email} = useParams();
    const [admin, setAdmin] = useState(
        {name: "", email: "", password:"", phone:"", gender:"", whatsApp:""});
    const [loading, setLoading] = useState(true);

    const [errors, setErrors] = useState();     

    let userName = "";    
    const token = localStorage.getItem("token");

    if(token){
        userName = jwtDecode(token).sub || "";
    }
    
    useEffect(() => {
        fetch(`http://localhost:8082/admins/${email}`,{
            headers:{'Authorization': `Bearer ${token}`}
        })
        .then(response => response.ok ? response.json() : Promise.reject(response))
        .then(data => {
            setAdmin(data);
            setLoading(false);
            console.log(admin);
        }).catch(console.error);
    }, [email]);

    const handleChange = e => 
        setAdmin  ({...admin, [e.target.name]: e.target.value});


    async function handleSubmit(e){
        e.preventDefault();
        try{

            await schema.validate(admin, { abortEarly: false });
            setErrors({});

            const response = await fetch(`http://localhost:8082/admins/update/${email}`,{
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(admin),
            });

            if(!response.ok){
                throw new Error("Network response was not ok");
            }

            alert("Created successfully");

            console.log(response);
            const data = await response.json();
            console.log("Saved: " + data);   

        }catch(err){
            if(err.name === 'ValidationError'){
                const errObj = {};
                err.inner.forEach(er => {
                   errObj[er.path] = er.message; 
                });
                setErrors(errObj);
            }
            else {
                alert('Error: ' + err.message);
            }
            console.log(err);
        }
    }


    return (
        <div className='client-container'>
            <form onSubmit={handleSubmit} className='client-container'>
                <label>
                    Name:
                    <input name="name" value={admin.name} onChange={handleChange}/>
                </label>
        
                <label>
                    Email:<input name="email" value={admin.email} onChange={handleChange}></input>
                </label>

                <label>
                    Password:<input type='password' name="password" value={admin.password} onChange={handleChange}></input>
                </label>
                
                <label>
                    Phone:<input name="phone" value={admin.phone} onChange={handleChange}></input>
                </label>
                
                <label>
                    WhatsApp:<input name="whatsApp" value={admin.whatsApp} onChange={handleChange}></input>
                </label>

                {/* <label>
                    Gender:<input name="gender" value={admin.gender} onChange={handleChange}></input>
                
                </label> */}
                
                {userName === admin.email && <button type="submit">Update admin</button>}

            </form>    
        </div>
        
    );

}
export default UpdateAdminForm;

