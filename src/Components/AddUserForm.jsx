import React, {useState} from 'react';
import './AddClient.css';
import * as yup from 'yup';

function AddUserForm(){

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
            .required("Gender is required")
        });


    const [user, setUser] = useState(
        {name: "", email: "",password:"", phone:"", gender:""});
     
    const [errors, setErrors] = useState();    

    const handleChange = e => 
        setUser  ({...user, [e.target.name]: e.target.value});

    const token = localStorage.getItem("token");

    async function handleSubmit(e){
        e.preventDefault();
        try{

            await schema.validate(user, { abortEarly: false });
            setErrors({});

            const response = await fetch(`http://localhost:8082/clients/create`,{
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(user),
            });

            if(!response.ok){
                throw new Error("Network response was not ok");
            }    

            alert("Created successfully!");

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
                    <input name="name" value={user.name} onChange={handleChange}></input>
                </label>
                
                <label>
                    Email:<input name="email" value={user.email} onChange={handleChange}></input>
                </label>

                <label>
                    Password:<input name="password" value={user.password} onChange={handleChange}></input>
                </label>
                
                <label>
                    Phone:<input name="phone" value={user.phone} onChange={handleChange}></input>
                </label>
                
                <label>
                    Gender:<input name="gender" value={user.gender} onChange={handleChange}></input>
                </label>
                
                <button type="submit">Create user</button>

            </form>    
        </div>

    );
}
export default AddUserForm;
