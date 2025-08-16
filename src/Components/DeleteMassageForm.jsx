import React, {useState, useEffect} from 'react';
import { Link } from "react-router-dom";
import { useParams } from 'react-router-dom';
import './AddClient.css';


function DeleteMassageForm(){
    const {id} = useParams();
    const [massage, setMassage] = useState(
        {name: "", duration: "", price:""});
    const [loading, setLoading] = useState(true);
    
    const token = localStorage.getItem("token");
    
    useEffect(() => {
        fetch(`http://localhost:8082/massages/${id}`,{
            headers:{'Authorization': `Bearer ${token}`}
        })
        .then(response => response.ok ? response.json() : Promise.reject(response))
        .then(data => {
            setMassage(data);
            setLoading(false);
            console.log("massage");
            console.log(massage);
        }).catch(console.error);
    }, []);

    const handleChange = e => 
        setMassage  ({...massage, [e.target.name]: e.target.value});


    async function handleSubmit(e){
        e.preventDefault();
        try{
            const response = await fetch(`http://localhost:8082/massages/delete/${id}`,{
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    'Authorization': `Bearer ${token}`
                },
            });
               setMassage({name:"", duration:"0", price:"0"}); 

        }catch(err){
            console.log(err);
        }
    }

    return (
        <div className='client-container'>
            <form onSubmit={handleSubmit} className='client-container'>
                <label>
                    Name:
                    <input name="name" value={massage.name} />
                </label>
        
                <label>
                    Name:
                    <input type='number' name="duration" value={massage.duration} />
                </label>

                <label>
                    Password:<input type="number" name="price" value={massage.price} ></input>
                </label>
                
                <button type="submit">Delete massage</button>

            </form>    
        </div>
        
    );

}
export default DeleteMassageForm;

