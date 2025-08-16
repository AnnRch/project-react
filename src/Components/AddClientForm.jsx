import React, {useState} from 'react';
import './AddClient.css';

function AddClientForm(){
    const [client, setClient] = useState(
        {name: "", email: "",password:"", phone:"", gender:""});

    const handleChange = e => 
        setClient  ({...client, [e.target.name]: e.target.value});

    const token = localStorage.getItem("token");

    async function handleSubmit(e){
        e.preventDefault();
        try{
            const response = await fetch(`http://localhost:8082/clients/create`,{
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(client),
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
                    <input name="name" value={client.name} onChange={handleChange}></input>
                </label>
                
                <label>
                    Email:<input name="email" value={client.email} onChange={handleChange}></input>
                </label>

                <label>
                    Password:<input name="password" value={client.password} onChange={handleChange}></input>
                </label>
                
                <label>
                    Phone:<input name="phone" value={client.phone} onChange={handleChange}></input>
                </label>
                
                <label>
                    Gender:<input name="gender" value={client.gender} onChange={handleChange}></input>
                </label>
                
                <button type="submit">Add client</button>

            </form>    
        </div>
        
    );

}
export default AddClientForm;
