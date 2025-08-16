import React, {useState, useEffect} from 'react';
import { Link } from "react-router-dom";
import { useParams } from 'react-router-dom';
import './AddClient.css';


function UpdateSalonForm(){
    const {id} = useParams();
    const [salon, setSalon] = useState(
        {name: "", city: "", street: "", number: ""}); 
    

    const [loading, setLoading] = useState(true);
    const token = localStorage.getItem("token");
    
    useEffect(() => {
        fetch(`http://localhost:8082/salons/${id}`,{
            headers:{'Authorization': `Bearer ${token}`}
        })
        .then(response => response.ok ? response.json() : Promise.reject(response))
        .then(data => {
            setSalon(data);
            setLoading(false);
            console.log("salon : " + salon);
        }).catch(console.error);
    }, [id]);

    const handleChange = e => 
        setSalon  ({...salon, [e.target.name]: e.target.value});


    // const handleChangeNumeric = e => 
    //     setMassage ({...massage, [e.target.name]: +e.target.value});


    async function handleSubmit(e){
        e.preventDefault();
        try{
            const response = await fetch(`http://localhost:8082/salons/update/${id}`,{
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(salon),
            });
            console.log(response);
            console.log(JSON.stringify(salon));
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
                    <input name="name" value={salon.name} onChange={handleChange}/>
                </label>
        
                <label>
                    City:<input  name="city" 
                        value={salon.city} 
                                onChange={handleChange}>
                        </input>
                </label>

                <label>
                    Street:<input  name="street" value={salon.street} 
                                    onChange={handleChange}>
                         </input>
                </label>
                
                <label>
                    Number:<input  name="number" value={salon.number} 
                                    onChange={handleChange}>
                         </input>
                </label>
                <button type="submit">Update salon</button>

            </form>    
        </div>
        
    );

}
export default UpdateSalonForm;

