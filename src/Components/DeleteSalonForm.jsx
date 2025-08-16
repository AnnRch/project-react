import React, {useState, useEffect} from 'react';
import { Link } from "react-router-dom";
import { useParams } from 'react-router-dom';
import './AddClient.css';


function DeleteSalonForm(){
    const {id} = useParams();
    const [salon, setSalon] = useState(
        {name: "", city: "", street:"", number:""});
    const [loading, setLoading] = useState(true);
    
    const token = localStorage.getItem("token");
    
    useEffect(() => {
        fetch(`http://localhost:8082/salons/${id}`,{
            headers: {'Authorization': `Bearer ${token}`}
        })
        .then(response => response.ok ? response.json() : Promise.reject(response))
        .then(data => {
            setSalon(data);
            setLoading(false);
            console.log(salon);
        }).catch(console.error);
    }, [id]);

    const handleChange = e => 
        setSalon  ({...salon, [e.target.name]: e.target.value});


    async function handleSubmit(e){
        e.preventDefault();
        try{
            const response = await fetch(`http://localhost:8082/salons/delete/${id}`,{
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    'Authorization': `Bearer ${token}`
                },
            });
               setSalon({name:"", city:"", street:"", number:""}); 

        }catch(err){
            console.log(err);
        }
    }

    return (
        <div className='client-container'>
            <form onSubmit={handleSubmit} className='client-container'>
                <label>
                    Name:
                    <input name="name" value={salon.name} />
                </label>
        
                <label>
                    City:
                    <input  name="city" value={salon.city} />
                </label>

                <label>
                    Street:<input name="street" value={salon.street} ></input>
                </label>
                
                <label>
                    Number:<input name="number" value={salon.number} ></input>
                </label>

                <button type="submit">Delete salon</button>

            </form>    
        </div>
        
    );

}
export default DeleteSalonForm;

