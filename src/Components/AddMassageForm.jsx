import React, {useState} from 'react';
import {api} from './api';
// import './MasterForm.css';
import './AddClient.css';

function AddMassageForm(){
    const [massage, setMassage] = useState(
        {name: "", duration: "",price:""});
       
    const handleChange = e => 
        setMassage  ({...massage, [e.target.name]: e.target.value});

    const token = localStorage.getItem("token");

    async function handleSubmit(e){
        e.preventDefault();
        try{
            const response = await fetch(`http://localhost:8082/massages/create`,{
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(massage),
            });
            console.log(response);
            const data = await response.json();
            console.log("Saved: " + data);   

        }catch(err){
            console.log(err);
        }
    }

    return (
        <div className='form-container'>
            <form onSubmit={handleSubmit}>
                <table border="1" cellPadding={10}>
                    <thead>
                        <tr>
                            <th>Fields</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <th>
                                <label>
                                    Name:
                                <input name="name" value={massage.name} onChange={handleChange}></input>
                                </label>
                            </th>
                        </tr>

                        <tr>
                            <th>
                                <label>
                                    Duration:<input name="duration" value={massage.duration} onChange={handleChange}>

                                    </input>
                                </label>
                            </th>
                        </tr>

                        <tr>
                            <th>
                                <label>
                                    Price:<input type="number" name="price" value={massage.price} onChange={handleChange}>

                                    </input>
                                </label>
                            </th>
                        </tr>

                        <tr>
                            <th>
                                <button type="submit">Add massage</button>
                            </th>
                        </tr>
                    </tbody>
                </table>    
        </form>    
        </div>
        
    );

}
export default AddMassageForm;