import React, {useState} from 'react';
import {api} from './api';
// import './MasterForm.css';
import './AddClient.css';
import * as yup from 'yup';

function AddMassageForm(){

    const schema = yup.object().shape({
            name: yup.string().required("Name is required"),
            duration: yup.number().min(20).required("Duration is required"),
            price: yup.number().integer().required("The price is required")
        });


    const [massage, setMassage] = useState(
        {name: "", duration: "",price:""});
    
    const [errors, setErrors] = useState();    
       
    const handleChange = e => 
        setMassage  ({...massage, [e.target.name]: e.target.value});

    const token = localStorage.getItem("token");

    async function handleSubmit(e){
        e.preventDefault();
        try{

            await schema.validate(massage, { abortEarly: false });
            setErrors({});

            const response = await fetch(`http://localhost:8082/massages/create`,{
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(massage),
            });

            if(!response.ok){
                throw new Error("Network response was not ok");
            }

            alert("Created successfully");

            console.log(response);
            const data = await response.json();
            console.log("Saved: " + data);   

        }catch(err){
            if(err.name === 'ValidationError'){
                const errObj = {};
                err.inner.forEach(er => {
                   errObj[er.path] = er.message; 
                });
                setErrors(errObj);
            }
            else {
                alert('Error: ' + err.message);
            }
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