import React, {useState, useEffect} from 'react';
import { Link } from "react-router-dom";
import { useParams } from 'react-router-dom';


function DeleteClientForm(){
    const {email} = useParams();
    const [client, setClient] = useState(
        {name: "", email: "", password:"", phone:"", gender:"", notes:""});
    const [loading, setLoading] = useState(true);
    
    const token = localStorage.getItem("token");
    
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
            const response = await fetch(`http://localhost:8082/clients/delete/${email}`,{
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    'Authorization': `Bearer ${token}`
                },
            });
               setClient({name:"", email:"", password:"", phone: "", gender: "", notes: ""}); 

        }catch(err){
            console.log(err);
        }
    }

    return (
        <div className='client-container'>
            <form onSubmit={handleSubmit} className='form-container'>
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
                
                
                <button type="submit">Delete client</button>

            </form>    
        </div>
        
    );

}
export default DeleteClientForm;

