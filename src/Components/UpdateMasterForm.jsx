import React, {useState, useEffect} from 'react';
import { Link } from "react-router-dom";
import { useParams } from 'react-router-dom';
import './AddClient.css';


function UpdateMasterForm(){
    const {email} = useParams();
    const [master, setMaster] = useState(
        {name: "", email: "", password:"", phone:"", gender:""});
    const [loading, setLoading] = useState(true);
    const token = localStorage.getItem("token");
    
    useEffect(() => {
        fetch(`http://localhost:8082/masters/${email}`,{
            headers:{'Authorization': `Bearer ${token}`}
        })
        .then(response => response.ok ? response.json() : Promise.reject(response))
        .then(data => {
            setMaster(data);
            setLoading(false);
            console.log(master);
        }).catch(console.error);
    }, [email]);

    const handleChange = e => 
        setMaster  ({...master, [e.target.name]: e.target.value});


    async function handleSubmit(e){
        e.preventDefault();
        try{
            const response = await fetch(`http://localhost:8082/masters/update/${email}`,{
                method: "PATCH",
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
                    <input name="name" value={master.name} onChange={handleChange}/>
                </label>
        
                <label>
                    Email:<input name="email" value={master.email} onChange={handleChange}></input>
                </label>

                <label>
                    Password:<input name="password" value={master.password} onChange={handleChange}></input>
                </label>
                
                <label>
                    Phone:<input name="phone" value={master.phone} onChange={handleChange}></input>
                </label>
                
                <label>
                    Gender:<input name="gender" value={master.gender} onChange={handleChange}></input>
                </label>
                
                
                <button type="submit">Update master</button>

            </form>    
        </div>
        
    );

}
export default UpdateMasterForm;

