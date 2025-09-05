import React, {useState, useEffect} from 'react';
import { Link } from "react-router-dom";
import { useParams } from 'react-router-dom';
import './AddClient.css';


function UpdateCabinetForm(){
    const {id} = useParams();
    const [cabinet, setCabinet] = useState(
        {number: 0, bedSize:""});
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
        }).catch(console.error);
    }, [id]);


    const handleChange = e => 
        setCabinet  ({...cabinet, [e.target.name]: e.target.value});

    const handleChangeNumeric = e => 
        setCabinet ({...cabinet, [e.target.name]: +e.target.value});


    async function handleSubmit(e){
        e.preventDefault();
        try{
            const response = await fetch(`http://localhost:8082/cabinets/update/${id}`,{
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(cabinet),
            });
            console.log(response);
            console.log(cabinet)
            console.log(JSON.stringify(cabinet));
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
                    Number:
                    <input type="number" name="number" value={cabinet.number} onChange={handleChangeNumeric}/>
                </label>
        
                <label>
                    Bed size:
                    <select name="bedSize" value={cabinet.bedSize} onChange={handleChange}>
                        <option value="">Select an option</option>
                        <option value="higher">Higher</option>
                        <option value="lower">Lower</option>
                    </select>
                </label>
                
                <button type="submit">Update cabinet</button>

            </form>    
        </div>
        
    );

}
export default UpdateCabinetForm;

