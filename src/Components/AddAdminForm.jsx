import React, {useState} from 'react';
import './AddClient.css';
import * as yup from 'yup';


function AddAdminForm(){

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


    const [admin, setAdmin] = useState(
        {name: "", email: "",password:"", phone:"", whatsApp:"" ,gender:""});

    const [errors, setErrors] = useState();   
    const [error, setError] = useState(); 

    const handleChange = e => {
         setAdmin  ({...admin, [e.target.name]: e.target.value});   
    }
        
    const token = localStorage.getItem("token");

    async function handleFormSubmit(e){
        e.preventDefault();
        try{
             
            await schema.validate(admin, { abortEarly: false });
            setErrors({});

            const response = await fetch(`http://localhost:8082/admins/create`,{
                method: "POST",
                headers: {"Content-Type": "application/json",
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
        <div >
            <form onSubmit={handleFormSubmit} className='client-container'>
                <label>
                    Name:
                    <input name="name" value={admin.name}  onChange={handleChange}></input>
                </label>
                
                {/* {errors.name && <div style={{ color: 'red' }}>{errors.name}</div>} */}

                <label>
                    Email:<input name="email" value={admin.email} onChange={handleChange}></input>
                </label>

                {/* {errors.email && <div style={{ color: 'red' }}>{errors.email}</div>} */}

                <label>
                    Password:<input name="password" value={admin.password} onChange={handleChange}></input>
                </label>
                
                {/* {errors.password && <div style={{ color: 'red' }}>{errors.password}</div>} */}

                <label>
                    Phone:<input name="phone" value={admin.phone}  onChange={handleChange}></input>
                </label>
                
                {/* {errors.phone && <div style={{ color: 'red' }}>{errors.phone}</div>} */}

                <label>
                    WhatsApp:<input name="whatsApp" value={admin.whatsApp}  onChange={handleChange}></input>
                </label>

                {/* {errors.WhatsApp && <div style={{ color: 'red' }}>{errors.WhatsApp}</div>} */}

                <label>
                    Gender:<input name="gender" value={admin.gender} onChange={handleChange}></input>
                </label>

                {/* {errors.gender && <div style={{ color: 'red' }}>{errors.gender}</div>} */}
                
                <button type="submit">Add admin</button>

            </form>    
        </div>
        
    );

}
export default AddAdminForm;
