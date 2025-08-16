import React, {useState, useEffect} from 'react';
import { Link } from "react-router-dom";
import { useParams } from 'react-router-dom';
import './AddClient.css';


function UpdateAdminForm(){
    const {email} = useParams();
    const [admin, setAdmin] = useState(
        {name: "", email: "", password:"", phone:"", gender:"", whatsApp:""});
    const [loading, setLoading] = useState(true);
    const token = localStorage.getItem("token");
    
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
            const response = await fetch(`http://localhost:8082/admins/update/${email}`,{
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(admin),
            });
            console.log(response);
            const data = await response.json();
            console.log("Saved: " + data);   

        }catch(err){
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
                    Password:<input name="password" value={admin.password} onChange={handleChange}></input>
                </label>
                
                <label>
                    Phone:<input name="phone" value={admin.phone} onChange={handleChange}></input>
                </label>
                
                <label>
                    Phone:<input name="whatsApp" value={admin.whatsApp} onChange={handleChange}></input>
                </label>

                <label>
                    Gender:<input name="gender" value={admin.gender} onChange={handleChange}></input>
                </label>
                
                
                <button type="submit">Update admin</button>

            </form>    
        </div>
        
    );

}
export default UpdateAdminForm;

