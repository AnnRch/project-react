import React, {useState, useEffect} from 'react';
import { Link } from "react-router-dom";
import { useParams } from 'react-router-dom';
// import { jwt_decode } from 'jwt-decode';


function UpdateClientForm(){
    const {email} = useParams();
    const [client, setClient] = useState(
        {name: "", email: "", password:"", phone:"", gender:""});
    const [loading, setLoading] = useState(true);
    
    const token = localStorage.getItem("token");
    // const decoded = jwt_decode(token);
    // const currentUsername = decoded.    

    
    useEffect(() => {
        fetch(`http://localhost:8082/clients/${email}`,{
            headers:{'Authorization': `Bearer ${token}`}
        })
        .then(response => response.ok ? response.json() : Promise.reject(response))
        .then(data => {
            setClient(data);
            setLoading(false);
            console.log(client);
        }).catch(console.error);
    }, [email]);

    const handleChange = e => 
        setClient  ({...client, [e.target.name]: e.target.value});


    async function handleSubmit(e){
        e.preventDefault();
        try{
            const response = await fetch(`http://localhost:8082/clients/update/${email}`,{
                method: "PATCH",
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
                    <input name="name" value={client.name} onChange={handleChange}/>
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
                
                
                <button type="submit">Update client</button>

            </form>    
        </div>
        
    );

}
export default UpdateClientForm;

