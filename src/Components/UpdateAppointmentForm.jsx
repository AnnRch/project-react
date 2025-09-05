import React, {useEffect, useState} from 'react';
import {api} from './api';
import './Appointments.css';
import { useNavigate, useParams } from 'react-router-dom';

function UpdateAppointmentForm(){

    const [admins, setAdmins] = useState([]);
    const [clients, setClients] = useState([]);
    const [massages, setMassages] = useState([]);
    const [selectedMassage, setSelectedMassage] = useState({
        name:"", duration:"", price:""
    });
    const [salons, setSalons] = useState([]);
    const [masters, setMasters] = useState([]);
    const [cabinets, setCabinets] = useState([]);
    const [appointment, setAppointment] = useState({
        dateDTO: "",
        timeDTO: "",
        salonID: "",
        masterEmail: "",
        massageID: "",
        clientEmail: "",
        adminEmail: "",
        cabinetID: "",
        totalAmount: ""
        // status: ""
    });
       
    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    const { id } = useParams();

    useEffect(() => {
        fetch(`http://localhost:8082/appointments/${id}`,{
            headers: {'Authorization': `Bearer ${token}`}
        })
        .then(resp => resp.json())
        .then(data => {
            setAppointment(data);
            console.log(data);
        })
    });

    const handleSalonChange = (e) => {
        const {value} = e.target;
        setAppointment(prev => ({
            ...prev,
            salonID: value
        }));
    };

    const handleMassageChange = (e) => {
        const {value} = e.target;
        setAppointment(prev => ({
            ...prev,
            massageID: value
        }))
    
        if(value){
            fetch(`http://localhost:8082/massages/${value}`,{
                headers:{'Authorization': `Bearer ${token}`}
            })
            .then(resp => resp.json())
            .then(data => {
                setSelectedMassage(data);
                console.log(data.price);
            })
        }

    };

    const handleDate = (e) => {
        const {value} = e.target;
        setAppointment(prev => ({
            ...prev,
            dateDTO: value
        }))
    };

    const handleTime = (e) => {
        const {value} = e.target;
        setAppointment(prev => ({
            ...prev,
            timeDTO: value
        }))
    };

    const handleMaster = (e) => {
        const {value} = e.target;
        setAppointment(prev => ({
            ...prev,
            masterEmail: value
        }))
    };

    const handleAdmin = (e) => {
        const {value} = e.target;
        setAppointment(prev => ({
            ...prev,
            adminEmail: value
        }))
    };

    const handleClient = (e) => {
        const {value} = e.target;
        setAppointment(prev => ({
            ...prev,
            clientEmail: value
        }))
    };

    const handleCabinet = (e) => {
        const {value} = e.target;
        setAppointment(prev => ({
            ...prev,
            cabinetID: value
        }))
    };

    const handleTotalAmount = (e) => {
        const {value} = e.target;
        setAppointment(prev => ({
            ...prev,
            totalAmount: value
        }));
    }; 

    useEffect(() => {
        try{

           fetch(`http://localhost:8082/admins`,{
            headers:{'Authorization': `Bearer ${token}`}
           })
            .then(resp => resp.json())
            .then(data => {
                setAdmins(data);
                console.log(data);
            }) 


            fetch(`http://localhost:8082/clients`,{
                headers:{'Authorization': `Bearer ${token}`}
            })
                .then(resp => resp.json())
                .then(data => {
                    setClients(data);
                    console.log(data);
                })

            fetch(`http://localhost:8082/salons`,{
                headers:{'Authorization': `Bearer ${token}`}
            })
                .then(resp => resp.json())
                .then(data => {
                     setSalons(data);
                     console.log("salons: " + data);   
                })

             fetch(`http://localhost:8082/massages`,{
                headers:{'Authorization': `Bearer ${token}`}
             })
                .then(resp => resp.json())
                .then(data => {
                    setMassages(data);
                    console.log("massages : " + data);
                })   

        }catch(err){
            console.error(err);
        }
            
    }, []);

    async function loadMastersByRequest(e){
        e.preventDefault();
        const params = new URLSearchParams({
            salonID : appointment.salonID,
            date: appointment.dateDTO,
            massageID: appointment.massageID,
            time: appointment.timeDTO
        });
        try{
            
            fetch(`http://localhost:8082/appointments/masters?${params.toString()}`,{
                headers:{'Authorization': `Bearer ${token}`}
            }) 
                .then(resp => resp.json())
                .then(data => {
                    setMasters(data);
                    console.log(data);
                })     
        }catch(err){
            console.log(err);
        }
    }

    async function loadCabinets(e){
        e.preventDefault();
        const params =  new URLSearchParams({
            salonID : appointment.salonID,
            date: appointment.dateDTO,
            time: appointment.timeDTO
        });
        try{
            fetch(`http://localhost:8082/appointments/cabinets?${params.toString()}`,{
                headers:{'Authorization': `Bearer ${token}`}
            })
                .then(resp => resp.json()
                .then(data => {
                    setCabinets(data);
                    console.log(data);
                })
            )
        }catch(err){
            console.log(err);
        }
    }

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
            navigate("/appointments/paginated");

        }catch(err){
            console.log(err);
        }
    }


    return (
        <div className='form-container'>
            <form  className='form-container' onSubmit={handleSubmit}>
                <div className='client-request'>

                    <label>Admins:</label>
                    <select name="adminEmail" value={appointment.adminEmail} onChange={handleAdmin}>
                        <option value="">{appointment.adminEmail ? appointment.adminEmail : "Select an option"}</option>
                        {
                            admins && admins.map((option) => (
                                <option key={option.id} value={option.email}>
                                    {option.name},{option.phone} , {option.whatsApp}
                                </option>
                            ))
                        }
                </select>

                    <label>Clients:</label>    
                        <select name="clientEmail" value={appointment.clientEmail} onChange={handleClient}>
                        <option value="">{appointment.clientEmail ? appointment.clientEmail : "Select an option"}</option>
                        {
                            clients && clients.map((option) => (
                                <option key={option.id} value={option.email}>
                                    {option.name},{option.phone}
                                </option>
                            ))
                        }
                </select>

                     <label>Salons:</label>

                <select name="salonID" value={appointment.salonID} onChange={handleSalonChange}>
                        <option value="">Select an option</option>
                        {
                            salons && salons.map((option) => (
                                <option key={option.id} value={option.id}>
                                    {option.name},{option.city} , {option.street}, {option.number}
                                </option>
                            ))
                        }
                </select>


                <label>Massages:</label>
                <select name="massageID" value={appointment.massageID} onChange={handleMassageChange}>
                        <option value="">{appointment.massageName ? appointment.massageName  : "Select an option"}</option>
                        {
                            massages && massages.map((option) => (
                                <option key={option.id} value={option.id}>
                                    {option.name},{option.duration} min, {option.price} lar
                                </option>
                            ))
                        }
                </select>
                <label>Date:</label>
                    <input type="date" name="dateDTO" value={appointment.dateDTO} onChange={handleDate}></input>
                <label>Time:</label>
                    <input type="time" name="timeDTO" value={appointment.timeDTO} onChange={handleTime}></input>
                

                 {/* <div className='client-response'> */}
                        <label>Masters by client request:</label> 
                     <button onClick={ e => loadMastersByRequest(e)}>Search for masters...</button>   
                     <select name="masterEmail" value={appointment.masterEmail} onChange={handleMaster}
                        disabled= {masters.length === 0}>
                        <option value="">{appointment.masterEmail ? appointment.masterEmail : "Select an option"}</option>
                        {
                            masters && masters.map((option) => (
                                <option key={option.id} value={option.email}>
                                    {option.name},{option.phone}
                                </option>
                            ))
                        }
                </select>

                <label>Cabinets:</label>
                <button onClick={ e => loadCabinets(e)}>Search for cabinets...</button> 
                <select name="cabinetID" value={appointment.cabinetID} disabled={cabinets.length === 0} 
                        onChange={handleCabinet}>
                        <option value="">{appointment.cabinetID ? appointment.cabinetID : "Select an option"}</option>
                        {
                            cabinets && cabinets.map((option) => (
                                <option key={option.id} value={option.id}>
                                    {option.number},{option.bedSize}
                                </option>
                            ))
                        }
                </select>
                <label>Payment amount: </label>
                <select name='totalAmount' value={appointment.totalAmount}
                        onChange={handleTotalAmount}
                >
                    <option value="">Select an option</option>
                    <option value={selectedMassage.price}>{selectedMassage.price}</option>
                    <option value={selectedMassage.price / 2}>{Math.round(selectedMassage.price / 2)}</option>
                </select>
                {/* </div>            */}
                <button type="submit">Update appointment</button>
                 </div>
            
            </form>    
        </div>
        
    );

}
export default UpdateAppointmentForm;