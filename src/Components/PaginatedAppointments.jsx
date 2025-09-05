

import React, { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from "react-router-dom";
import './Appointments.css';
import { jwtDecode } from "jwt-decode";


function PaginatedAppointments() {
  
  const [appointments, setAppointments] = useState([]);
  const [salons, setSalons] = useState([]);
  const [masters, setMasters] = useState([]);
  const [selectedSalon, setSelectedSalon] = useState('');
  const [selectedMaster, setSelectedMaster] = useState({});  
  const [date, setDate] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  const today = new Date();  

   const token = localStorage.getItem("token");
   let roles = [];

   if(token) {
    const decoded = jwtDecode(token);
    roles = decoded.roles || [];
   }

  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const pageSize = 3;

  const [sortField, setSortField] = useState("dateDTO");
  const [sortOrder, setSortOrder] = useState("desc");
  const [sortFields, setSortFields] = useState([
    {field: "id", order: "asc"},
    {field: "dateDTO", order: "asc"},
    {field: "timeDTO", order: "asc"},
    {field: "masterEmail", order: "asc"},
    {filed: "adminEmail", order: "asc"},
    {field: "clientEmail", order: "asc"},
    {filed: "salonID", order: "asc"},
    {filed: "cabinetID", order: "asc"},
    {field: "totalAmonut", order: "asc"}
  ]);
  

useEffect(() => {
   
  fetch(`http://localhost:8082/appointments/paginated?page=${page}&size=${pageSize}&sortBy=${sortField}&direction=${sortOrder}`,{
        headers: {'Authorization': `Bearer ${token}`}
  })
  .then(res=>res.json())
  .then(data=>{
    setAppointments(data.content);
    setTotalPages(data.totalPages);
    setLoading(false);
    console.log("paginated: " + data.content);

  })
  .catch(err=>console.log(err));
  
},[sortField, sortOrder, page]);


useEffect(() => {
    fetch(`http://localhost:8082/salons`, {
        headers: {'Authorization': `Bearer ${token}`}
    })
    .then(res => res.json())
    .then(data => {
        setSalons(data);
        setLoading(false);
        console.log(data);  
    })
}, []);

const handleChange = (e) => {
    setSelectedSalon(e.target.value);
    setSelectedMaster("");
    if(e.target.value != ""){
        try{
         fetch(`http://localhost:8082/salons/${e.target.value}/masters`,{
            headers: {'Authorization': `Bearer ${token}`}
         })
        .then(res => res.json())
        .then(data =>  {
            setMasters(data);
            console.log(data);
        })
        }catch(err){
            console.log(err);
        }
    }else {
        setMasters([]);
    }
    
};

const handleMaster = (e) => {
    setSelectedMaster(e.target.value);
};

const handleSort = (field) => {
    if(field === sortField){
        setSortOrder(prev => (prev === "asc" ? "desc" : "asc"));
    }
    else {
        setSortField(field);
        setSortOrder("asc");
    }
    console.log(sortField);
};

async function selectBySalon(){
    try{
            await fetch(`http://localhost:8082/appointments/salons/${selectedSalon}`,{
                headers: {'Authorization': `Bearer ${token}`}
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
            headers: {'Authorization': `Bearer ${token}`}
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

async function selectByDate(){
    try{
            await fetch(`http://localhost:8082/appointments/paginated/${date}?page=${page}&size=${pageSize}&sortBy=${sortField}&direction=${sortOrder}`,{
                headers: {'Authorization': `Berear ${token}`}
            })
            .then(resp => resp.json())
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
            headers: {'Authorization': `Bearer ${token}`}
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
            headers: {'Authorization': `Bearer ${token}`}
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
    else if (date && !selectedSalon){
        selectByDate();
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
                headers: {
                        "Content-Type": "application/json",
                        'Authorization': `Bearer ${token}`
                },
            });
              setAppointments(prev => prev.filter(item => item.id != id)); 

        }catch(err){
            console.log(err);
        }
    
    }


    async function updateAmount(id, amount){
        try{

            await fetch(`http://localhost:8082/appointments/update/${id}/${amount}`,{
                method: "PATCH",
                headers: {'Authorization': `Bearer ${token}`}
            })
                setAppointments(prev => 
                    prev.map(item => 
                                item.id === id 
                                    ? {...item, totalAmount: amount, status: "CONFIRMED"} 
                                    : item));
        }catch(error){
            console.log(error);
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
            <select value={selectedMaster} disabled={masters.length === 0}
                    onLoad={handleMaster} onChange={handleMaster}>
                        <option value="">Select an option</option>
                        {
                          salons && masters && masters.map((option) => (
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
                     <button type='submit' disabled={!selectedSalon && !date} onClick={filter}>Filter</button> 
                     {roles.includes("ROLE_ADMIN") && <button type='submit' onClick={() => navigate("/appointments/create")}>Add new</button> }  
                     <button type='submit' disabled={!selectedSalon || !selectedMaster || !date}
                        onClick={() => navigate(`/appointments/times/${selectedSalon}/${selectedMaster}/${date}`)}>Get master info</button>
                </div>
        
        <table border="1" cellPadding="10">
            <thead>
                <tr>
                    <th onClick={() => handleSort("id")}>
                        Appointment number {sortField === "id" ? (sortOrder === "asc" ? "↑" : "↓") : ""}
                    </th>
                    <th onClick={() => handleSort("adminEmail")}>
                        Admin {sortField === "adminEmail" ? (sortOrder === "asc" ? "↑" : "↓") : ""}
                    </th>
                    <th onClick={() => handleSort("dateDTO")}>
                        Date {sortField === "dateDTO" ? (sortOrder === "asc" ? "↑" : "↓") : ""}
                    </th>
                    <th onClick={() => handleSort("salonID")}>
                        Salon {sortField === "salonID" ? (sortOrder === "asc" ? "↑" : "↓") : ""}
                    </th>
                    <th onClick={() => handleSort("masterEmail")}>
                        Master {sortField === "masterEmail" ? (sortOrder === "asc" ? "↑" : "↓") : ""}
                    </th>
                    <th onClick={() => handleSort("massageID")}>
                        Massage {sortField === "massageID" ? (sortOrder === "asc" ? "↑" : "↓") : ""}
                    </th>
                    <th onClick={() => handleSort("timeDTO")}>
                        Time {sortField === "timeDTO" ? (sortOrder === "asc" ? "↑" : "↓") : ""}
                    </th>
                    <th onClick={() => handleSort("clientEmail")}>
                        Client {sortField === "clientEmail" ? (sortOrder === "asc" ? "↑" : "↓") : ""}
                    </th>
                    <th onClick={() => handleSort("cabinetID")}>
                        Cabinet {sortField === "cabinetID" ? (sortOrder === "asc" ? "↑" : "↓") : ""}
                    </th>
                    <th onClick={() => handleSort("totalAmount")}>
                        Total cost {sortField === "totalAmount" ? (sortOrder === "asc" ? "↑" : "↓") : ""}
                    </th>
                    <th>Status</th>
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
                                    <td>
                                       <Link to={`/masters/${appointment.masterEmail.substring(appointment.masterEmail.indexOf(',')+1)}`}>
                                        {appointment.masterEmail.substring(0,appointment.masterEmail.indexOf(','))}
                                       </Link>
                                    </td>
                                    <td>{appointment.massageName}</td>
                                    <td>{appointment.timeDTO}</td>
                                    <td>{appointment.clientEmail}</td>
                                    <td>{appointment.cabinetID}</td>
                                    <td>{appointment.totalAmount}
                                        {appointment.totalAmount < parseInt(appointment.massageName.substring
                                         (  appointment.massageName.indexOf('n') + 2, 
                                            appointment.massageName.lastIndexOf(' ')    
                                         ))
                                         && 
                                         <button type='submit' onClick={() => updateAmount(appointment.id, appointment.totalAmount * 2)}>Full pay</button>
                                        }
                                    </td>
                                    <td>{appointment.status}</td>

                                    {roles.includes("ROLE_ADMIN") && 
                                        <td>
                                            <button type='submit' onClick={() => deleteAppointment(appointment.id)}>Cancel</button>
                                        </td>
                                    }
                                </tr>
                            ))
                    )
                }
            </tbody>
        </table>
        <div>
            <button onClick={() => setPage(p => Math.max(p - 1, 0))} 
                    disabled={page === 0}>
                Prev        
            </button>
            <span>Page {page + 1} of {totalPages}</span>
            <button onClick={() => setPage(p => Math.min(p + 1, totalPages - 1))}
                    disabled={page >= totalPages - 1}>
                 Next           
            </button>
        </div>
    </div>
  );
}

export default PaginatedAppointments;

