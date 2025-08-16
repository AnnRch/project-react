
import { useState, useEffect } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { useParams } from 'react-router-dom';
import './Appointments.css';
import { jwtDecode } from 'jwt-decode';

function Appointments() {
  const {id} = useParams();  
  const [appointments, setAppointments] = useState([]);
  const [salons, setSalons] = useState([]);
  const [masters, setMasters] = useState([]);
  const [selectedSalon, setSelectedSalon] = useState('');
  const [selectedMaster, setSelectedMaster] = useState({});  
  const [date, setDate] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  

  let roles = [];
  let userName = "";
  const token = localStorage.getItem("token");

  if(token){
    roles = jwtDecode(token).roles || [];
    userName = jwtDecode(token).sub || "";
  }

useEffect(() => {
  fetch(`http://localhost:8082/appointments`,{
    headers:{'Authorization': `Bearer ${token}`}
  })
  .then(res=>res.json())
  .then(data=>{
    setAppointments(data);
    setLoading(false);
    console.log(data);
  })
  .catch(err=>console.log(err));


  fetch(`http://localhost:8082/salons`,{
    headers:{'Authorization': `Bearer ${token}`}
  })
    .then(res => res.json())
    .then(data => {
        setSalons(data);
        setLoading(false);
        console.log(data);
    })
},[]);


const handleChange = (e) => {
    setSelectedSalon(e.target.value);
    setSelectedMaster("");
    fetch(`http://localhost:8082/salons/${e.target.value}/masters`,{
        headers:{'Authorization': `Bearer ${token}`}
    })
        .then(res => res.json())
        .then(data =>  {
            setMasters(data);
            console.log(data);
        })
};

const handleMaster = (e) => {
    setSelectedMaster(e.target.value);
};

async function selectBySalon(){
    try{
            await fetch(`http://localhost:8082/appointments/salons/${selectedSalon}`,{
                headers:{'Authorization': `Bearer ${token}`}
            })
                .then(res => res.json())
                .then(data => {
                    setAppointments(data);
                    console.log(data);
                })
    }catch(err){
        console.log(err);
    }
}

async function selectBySalonAndMaster(){
    try{
         await fetch(`http://localhost:8082/appointments/salons/${selectedSalon}/masters/${selectedMaster}`,{
            headers:{'Authorization': `Bearer ${token}`}
         })
            .then(res => res.json())
            .then(data => {
                setAppointments(data);
                console.log(data);
            })  
    }catch(err){
        console.log(err);
    }
}

async function selectBySalonAndDate(){
    try{
        await fetch(`http://localhost:8082/appointments/salons/${selectedSalon}/${date}`,{
            headers:{'Authorization': `Bearer ${token}`}
        })
        .then(res => res.json()
        .then(data => {
            setAppointments(data);
            console.log(data);    
        }
    ))
    }catch(err){
        console.log(err);
    }
}

async function selectBySalonAndMasterAndDate(){
    try{
        await fetch(`http://localhost:8082/appointments/salons/${selectedSalon}/masters/${selectedMaster}/${date}`,{
            headers:{'Authorization': `Bearer ${token}`}
        })
            .then(res => res.json())
            .then(data => {
                setAppointments(data);
                console.log(data);
            })
    }catch(err){
        console.log(err);
    }
}

async function filter(){
    if(selectedSalon && !selectedMaster && !date){
        selectBySalon();
    }
    else if (selectedSalon && selectedMaster && !date){
        selectBySalonAndMaster();
    }
    else if(selectedSalon && selectedMaster && date){
        selectBySalonAndMasterAndDate();
    }
    else if(selectedSalon && !selectedMaster && date){
        selectBySalonAndDate();
    }
}

 async function deleteAppointment(id){
        try{
            const response = await fetch(`http://localhost:8082/appointments/delete/${id}`,{
                method: "DELETE",
                headers: {"Content-Type": "application/json"},
            });
              setAppointments(prev => prev.filter(item => item.id != id)); 

        }catch(err){
            console.log(err);
        }
    }

  return (
    <div className="App">
    <div className='listbox'>
        <div className='div-label'>
            <label>Salon:</label>
        </div>
        
                    <select value={selectedSalon} onChange={handleChange}>
                        <option value="">Select an option</option>
                        {
                            salons && salons.map((option) => (
                                <option key={option.id} value={option.id}>
                                    {option.name},{option.city} , {option.street}, {option.number}
                                </option>
                            ))
                        }
                    </select>
            
            <div className='div-label'>
                <label>Master:</label>
            </div>
            <select value={selectedMaster} onLoad={handleMaster} onChange={handleMaster}>
                        <option value="">Select an option</option>
                        {
                            masters && masters.map((option) => (
                                <option key={option.id} value={option.email}>
                                    {option.name},{option.email} , {option.phone}
                                </option>
                            ))
                        }
                    </select>

                    <div className='div-label'>
                        <label>Date:</label>
                    </div>
                     <input type="date" value={date} onChange={e => setDate(e.target.value)}></input>   
                     <button type='submit' onClick={filter}>Filter</button> 
                     {roles.includes("ROLE_ADMIN") &&
                        <button type='submit' onClick={() => navigate("/appointments/create")}>
                            Add new
                        </button>
                     }
                           
    </div>
        
        <table border="1" cellPadding="10">
            <thead>
                <tr>
                    <th>Appointment number</th>
                    <th>Admin</th>
                    <th>Date</th>
                    <th>Salon</th>
                    <th>Master</th>
                    <th>Massage</th>
                    <th>Time</th>
                    <th>Client</th>
                    <th>Cabinet</th>
                    <th>Total cost</th>
                    {roles.includes("ROLE_ADMIN") && <th>Cancel</th>}
                </tr>
            </thead>
            <tbody>
                {
                    appointments.length === 0 ? (
                        <tr><td colSpan="11">Loading...</td></tr>
                    )
                    :(
                        appointments.map(appointment => (
                                <tr key={appointment.id}>
                                    <td>{appointment.id}</td>
                                    <td><Link to={`/admins/${appointment.adminEmail}`}>
                                        {appointment.adminEmail}
                                        </Link>
                                    </td>
                                    <td>{appointment.dateDTO}</td>
                                    <td>{appointment.salonID}</td>
                                    <td><Link to={`/masters/${appointment.masterEmail}`}>
                                        {appointment.masterEmail}
                                        </Link></td>
                                    <td>{appointment.massageName}</td>
                                    <td>{appointment.timeDTO}</td>
                                    <td>{appointment.clientEmail}</td>
                                    <td>{appointment.cabinetID}</td>
                                    <td>{appointment.totalAmount}</td>
                                    <td>
                                        <button type='submit' onClick={() => deleteAppointment(appointment.id)}>Cancel</button>
                                    </td>
                                </tr>
                            ))
                    )
                }
            </tbody>

        </table>
    </div>
  );
}

export default Appointments;
