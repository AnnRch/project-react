import React, {useState} from 'react';
import './AddClient.css';

function AddCabinetForm(){
    const [cabinet, setCabinet] = useState(
        {number: "", bedSize: 0});

    const [selectedBedSize, setSelectedBedSize] = useState();   

    const handleChange = e => 
        setCabinet  ({...cabinet, [e.target.name]: e.target.value});

    const token = localStorage.getItem("token");

    async function handleSubmit(e){
        e.preventDefault();
        try{
            const response = await fetch(`http://localhost:8082/cabinets/create`,{
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                     'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(cabinet),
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
                    Number:
                    <input type="number" name="number" value={cabinet.number} onChange={handleChange}></input>
                </label>
        
                <label>
                    Bed size:
                    <select name="bedSize" value={cabinet.bedSize} onChange={handleChange}>
                        <option value="">Select an option</option>
                        <option value="higher">Higher</option>
                        <option value="lower">Lower</option>
                    </select>
                </label>

                <button type="submit">Add cabinet</button>

            </form>    
        </div>
        
    );

}
export default AddCabinetForm;
