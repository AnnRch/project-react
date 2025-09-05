import React, {useState, useEffect} from 'react';
import { Link } from "react-router-dom";
import { useParams } from 'react-router-dom';
import './AddClient.css';
import * as yup from 'yup';


function UpdatePayment(){

    const { id } = useParams();
    const [appointment, setAppointment] = useState(
        {
            dateDTO: "",
            timeDTO: "",
            salonID: "",
            masterEmail: "",
            massageID: "",
            clientEmail: "",
            adminEmail: "",
            cabinetID: "",
            totalAmount: ""
        });

    const [loading, setLoading] = useState(true);
    const [errors, setErrors] = useState();    

    const token = localStorage.getItem("token");
    
    useEffect(() => {
        fetch(`http://localhost:8082/appointments/${id}`,{
            headers:{'Authorization': `Bearer ${token}`}
        })
        .then(response => response.ok ? response.json() : Promise.reject(response))
        .then(data => {
            setAppointment(data);
            setLoading(false);
            console.log(appointment);
        }).catch(console.error);
    }, [id]);

    const handleChange = e => 
        setMaster  ({...appointment, [e.target.name]: e.target.value});


    async function handleSubmit(e){
        e.preventDefault();
        try{

            const response = await fetch(`http://localhost:8082/appointments/update/${id}`,{
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(appointment),
            });


            console.log(response);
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
                    <input name="salonID" value={appointment.salonID} onChange={handleChange}/>
                </label>
        
                <label>
                    Email:<input name="adminEmail" value={appointment.adminEmail} onChange={handleChange}></input>
                </label>

                <label>
                    Password:<input  name="clientEmail" value={appointment.clientEmail} onChange={handleChange}></input>
                </label>
                
                <label>
                    Phone:<input name="massageID" value={appointment.massageID} onChange={handleChange}></input>
                </label>
                
                <label>
                    Gender:<input name="masterEmail" value={appointment.masterEmail} onChange={handleChange}></input>
                </label>
                
                <label>
                    Gender:<input type="date" name="dateDTO" value={appointment.dateDTO} onChange={handleChange}></input>
                </label>

                <label>
                    Gender:<input type="time" name="timeDTO" value={appointment.timeDTO} onChange={handleChange}></input>
                </label>


                

                <button type="submit">Update master</button>

            </form>    
        </div>
        
    );

}
export default UpdatePayment;

