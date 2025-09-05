import React, {useState, useEffect} from 'react';
import { Link } from "react-router-dom";
import { useParams } from 'react-router-dom';
import './AddClient.css';
import * as yup from 'yup';


function UpdateSalonForm(){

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

    const {id} = useParams();
    const [salon, setSalon] = useState(
        {name: "", city: "", street: "", number: ""}); 
    

    const [loading, setLoading] = useState(true);

    const [errors, setErrors] = useState();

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



    async function handleSubmit(e){
        e.preventDefault();
        try{

            await schema.validate(salon, { abortEarly: false });
            setErrors({});

            const response = await fetch(`http://localhost:8082/salons/update/${id}`,{
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(salon),
            });

            if(!response.ok){
                    throw new Error("Network response was not ok");
                }

                alert("Updated successfully");


            console.log(response);
            console.log(JSON.stringify(salon));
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

