import React, {useState} from 'react';
import {api} from './api';
import './MasterForm.css';
import './AddClient.css';

function MasterForm(){
    const [master, setMaster] = useState(
        {name: "", email: "",password:"", phone:"", gender:""});
    const {name, email, password, phone, gender} = master;    
    const handleChange = e => 
        setMaster  ({...master, [e.target.name]: e.target.value});

    const token = localStorage.getItem("token");

    async function handleSubmit(e){
        e.preventDefault();
        try{
            const response = await fetch(`http://localhost:8082/masters/create`,{
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(master),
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
                    <input name="name" value={master.name} onChange={handleChange}></input>
                </label>
                
                <label>
                    Email:<input name="email" value={master.email} onChange={handleChange}></input>
                </label>

                <label>
                    Password:<input type="password" name="password" value={master.password} onChange={handleChange}></input>
                </label>
                
                <label>
                    Phone:<input name="phone" value={master.phone} onChange={handleChange}></input>
                </label>
                
                <label>
                    Gender:<input name="gender" value={master.gender} onChange={handleChange}></input>
                </label>
                
                
                <button type="submit">Add master</button>

            </form>    
        </div>
        
    );

}
export default MasterForm;