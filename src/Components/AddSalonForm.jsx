import React, {useState} from 'react';
import {api} from './api';
import './AddClient.css';

function AddSalonForm(){
    const [salon, setSalon] = useState(
        {name: "", city: "", street:"", number:""});
       
    const handleChange = e => 
        setSalon  ({...salon, [e.target.name]: e.target.value});

    const token = localStorage.getItem("token");

    async function handleSubmit(e){
        e.preventDefault();
        try{
            const response = await fetch(`http://localhost:8082/salons/create`,{
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(salon),
            });
            console.log(response);
            const data = await response.json();
            console.log("Saved: " + data);   

        }catch(err){
            console.log(err);
        }
    }

    return (
        <div className='form-container'>
            <form onSubmit={handleSubmit} className='client-container'>
                <label>
                    Name:
                    <input name="name" value={salon.name} onChange={handleChange}></input>
                </label>
                
                <label>
                    City:<input name="city" value={salon.city} onChange={handleChange}>

                    </input>
                </label>

                <label>
                    Street:<input  name="street" value={salon.street} onChange={handleChange}>

                    </input>
                </label>

                <label>
                    Number:<input  name="number" value={salon.number} onChange={handleChange}>

                    </input>
                </label>
                    
                <button type="submit">Add salon</button>

            </form>    
        </div>
        
    );

}
export default AddSalonForm;