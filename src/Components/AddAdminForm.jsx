import React, {useState} from 'react';
import './AddClient.css';

function AddAdminForm(){
    const [admin, setAdmin] = useState(
        {name: "", email: "",password:"", phone:"", whatsApp:"" ,gender:""});

    const handleChange = e => 
        setAdmin  ({...admin, [e.target.name]: e.target.value});

    const token = localStorage.getItem("token");

    async function handleSubmit(e){
        e.preventDefault();
        try{
            const response = await fetch(`http://localhost:8082/admins/create`,{
                method: "POST",
                headers: {"Content-Type": "application/json",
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
        <div >
            <form onSubmit={handleSubmit} className='client-container'>
                <label>
                    Name:
                    <input name="name" value={admin.name} onChange={handleChange}></input>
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
                    Phone:<input name="WhatsApp" value={admin.whatsApp} onChange={handleChange}></input>
                </label>

                <label>
                    Gender:<input name="gender" value={admin.gender} onChange={handleChange}></input>
                </label>
                
                <button type="submit">Add admin</button>

            </form>    
        </div>
        
    );

}
export default AddAdminForm;
