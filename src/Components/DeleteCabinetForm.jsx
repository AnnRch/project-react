import React, {useState, useEffect} from 'react';
import { Link } from "react-router-dom";
import { useParams } from 'react-router-dom';


function DeleteCabinetForm(){
    const {id} = useParams();
    const [cabinet, setCabinet] = useState(
        {number: "", bedSize: ""});
    const [loading, setLoading] = useState(true);
    
    const token = localStorage.getItem("token");
    
    useEffect(() => {
        fetch(`http://localhost:8082/cabinets/${id}`,{
            headers:{'Authorization': `Bearer ${token}`}
        })
        .then(response => response.ok ? response.json() : Promise.reject(response))
        .then(data => {
            setCabinet(data);
            setLoading(false);
            console.log(cabinet);
        }).catch(console.error);
    }, [id]);

    const handleChange = e => 
        setCabinet  ({...cabinet, [e.target.name]: e.target.value});


    async function handleSubmit(e){
        e.preventDefault();
        try{
            const response = await fetch(`http://localhost:8082/cabinets/delete/${id}`,{
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    'Authorization': `Bearer ${token}`
                },
            });
               setCabinet({number:"", bedSize:""}); 

        }catch(err){
            console.log(err);
        }
    }

    return (
        <div className='client-container'>
            <form onSubmit={handleSubmit} className='form-container'>
                <label>
                    Number:
                    <input name="number" value={cabinet.number} onChange={handleChange}/>
                </label>
        
                <label>
                    Bed size:<input name="bedSize" value={cabinet.bedSize} onChange={handleChange}></input>
                </label>                
                
                <button type="submit">Delete cabinet</button>

            </form>    
        </div>
        
    );

}
export default DeleteCabinetForm;

