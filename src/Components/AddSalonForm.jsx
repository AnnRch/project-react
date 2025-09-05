import React, {useState} from 'react';
import './AddClient.css';
import { useNavigate } from 'react-router-dom';
import * as yup from 'yup';


function AddSalonForm(){

    const timeSchema = yup.string()
                        .required("Open time is required")
                        .matches(/^([01]\d|2[0-3]):([0-5]\d)$/, "Time in HH:mm format")

    const schema = yup.object().shape({
                name: yup.string().required("Name is required"),
                city: yup.string().required("City is requrired"),
                street: yup.string().required("Street is requrired"),
                number: yup.string().required("Number is requrired"),
                openTime: timeSchema,
                closedTime : timeSchema
            });


    const navigate = useNavigate();
    const [salon, setSalon] = useState(
        {name: "", city: "", street:"", number:"", openTime:"", closedTime:""});

    const [errors, setErrors] = useState(); 
       
    const handleChange = e => 
        setSalon  ({...salon, [e.target.name]: e.target.value});

    const token = localStorage.getItem("token");

    async function handleSubmit(e){
        e.preventDefault();
        try{

            await schema.validate(salon, { abortEarly: false });
            setErrors({});

            const response = await fetch(`http://localhost:8082/salons/create`,{
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(salon),
            });

                if(!response.ok){
                    throw new Error("Network response was not ok");
                }

                alert("Created successfully");

            console.log(response);
            const data = await response.json();
            console.log("Saved: " + data);   
            navigate(`/salons`);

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
            <form onSubmit={handleSubmit} className='client-container'>
                <label>
                    Name:
                    <input name="name" value={salon.name} onChange={handleChange}></input>
                </label>
                
                <label>
                    City:<input name="city" value={salon.city} onChange={handleChange}>

                    </input>
                </label>

                <label>
                    Street:<input  name="street" value={salon.street} onChange={handleChange}>

                    </input>
                </label>

                <label>
                    Number:<input  name="number" value={salon.number} onChange={handleChange}>

                    </input>
                </label>

                   <label>
                        Open time:
                        <input type="time" name="openTime" value={salon.openTime} onChange={handleChange}></input>
                    </label> 

                    <label>
                        Closed time: 
                        <input type="time" name="closedTime" value={salon.closedTime} onChange={handleChange}></input>
                    </label>

                <button type="submit">Add salon</button>

            </form>    
        </div>
        
    );

}
export default AddSalonForm;