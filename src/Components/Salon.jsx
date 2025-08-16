import UserInfo from "./UserInfo";
import './Salon.css';
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

function Salon(){

    const { id } = useParams();
    const [salon, setSalon] = useState({});
    const [masters, setMasters] = useState([]);
    const [allMasters, setAllMasters] = useState([]);
    const [cabinets, setCabinets] = useState([]);
    const [allCabinets, setAllCabinets] = useState([]);
    const [selectedMaster, setSelectedMaster] = useState('');
    const [selectedCabinet, setSelectedCabinet] = useState('');
    const [loading, setLoading] = useState(true);

    let roles = [];
    const token = localStorage.getItem("token");

    if(token){
        roles = jwtDecode(token).roles || [];
    }

    useEffect(() => {

    fetch(`http://localhost:8082/salons/${id}`,{
        headers:{'Authorization': `Bearer ${token}`}
    })
    .then(res=>res.json())
    .then(data=>{
        setSalon(data);
        setLoading(false);
  })
  .catch(err=>console.log(err));

  console.log("id : "+ id);

  fetch(`http://localhost:8082/salons/${id}/masters`,{
    headers:{'Authorization': `Bearer ${token}`}
  })
    .then(res => res.json())
    .then(data => {
        setMasters(data);
        setLoading(false);
        console.log(data);
    })
    .catch(err => console.log(err));

    fetch(`http://localhost:8082/masters`,{
        headers:{'Authorization': `Bearer ${token}`}
    })
        .then(res => res.json())
        .then(data =>{
              setAllMasters(data);
              setLoading(false);
              console.log(data);
        })
            

    fetch(`http://localhost:8082/salons/${id}/cabinets`,{
        headers:{'Authorization': `Bearer ${token}`}
    })
        .then(res => res.json())
        .then(data => {
            setCabinets(data);
            console.log(data);
        }) 
        .catch(err => console.log(err));
        
     fetch(`http://localhost:8082/cabinets`,{
        headers:{'Authorization': `Bearer ${token}`}
     })
        .then(res => res.json())
        .then(data => {
            setAllCabinets(data);
            console.log(data);
        })   

},[allMasters, allCabinets]);

const handleChange = (e) => {
    setSelectedMaster(e.target.value);
};

const handleCabinet = (e) => {
    setSelectedCabinet(e.target.value);
};

async function addMaster(e){
        e.preventDefault();
        try{

            const response = await fetch(`http://localhost:8082/salons/${id}/masters/add/${selectedMaster}`,{
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(salon)
            });
            console.log(response);
            const data = await response.json();
            console.log("Saved: " + data);

        }catch(err){
            console.error(err);
        }
        console.log(selectedMaster);
    }

    async function addCabinet(){
        try{
                const response = await fetch(`http://localhost:8082/salons/${id}/cabinets/add/${selectedCabinet}`,{
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(salon)
                });
                    console.log(response);
                    const data = await response.json();
                    console.log("Saved: " + data);
        }catch(err){
            console.log(err);
        }
       console.log(selectedCabinet);
    }

    async function deleteMaster(email){
        // e.preventDefault();
        try{
            const response = await fetch(`http://localhost:8082/salons/${id}/masters/delete/${email}`,{
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    'Authorization': `Bearer ${token}`
                },
                
            });
        
            setMasters(currentMasters => 
                currentMasters.filter(master => master.email != email));
            
            
        }catch(err){
            console.error(err);
        }
    }

    async function deleteCabinet(id){
        try{
            const response = await fetch(`http://localhost:8082/salons/${id}/cabinets/delete/${id}`,{
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    'Authorization': `Bearer ${token}`
                },
            });

        setCabinets(currentCabinet => currentCabinet.filter(cabinet => cabinet.id != id));

        }catch(err){
            console.error(err);
        }
    }

    return(
        <div className="container">
            <div className="para">
                 <p>Name: {salon.name}</p>
                <p>City:  {salon.city}</p>
                <p>Street: {salon.street}</p>
                <p>Number: {salon.number}</p>
            </div>
           
           <div className="header">
                <h3>Masters / Cabinets</h3>
           </div>
            <div className="master-div">  
        
        <table>
            <thead>
                <tr>
                    <th></th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>
                         <table border="1" cellPadding={10}>
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    {roles.includes("ROLE_ADMIN") && <th>Detach master from salon</th>}
                                </tr>
                            </thead>
                            <tbody>
                                {masters.map((master) => (
                                    <tr key={master.id}>
                                        <td>
                                            <Link to={`/masters/${master.email}`}>{master.name}</Link>
                                        </td>
                                        {roles.includes("ROLE_ADMIN") &&
                                             <td>
                                            <button onClick={()=> deleteMaster(master.email)}>Dettach</button>
                                        </td>
                                        }
                                    </tr>    
                                ))}
                    
                            </tbody>
                        </table>
                    </td>

                {roles.includes("ROLE_ADMIN") &&
                    <td>
                    <div>
                        <h3>All masters</h3>
                        <select value={selectedMaster} onChange={handleChange}>
                            <option value="">Select an option</option>
                            {
                                allMasters && allMasters.map((option) => (
                                    <option key={option.id} value={option.email}>
                                        {option.name}
                                    </option>
                                ))
                            }
                        </select>
                        <button className="master-button" onClick={addMaster} >Add master</button>     
                    </div>
                </td>   
                }        
                
                </tr>

                  <tr>
                    <td>
                        <table border="1" cellPadding={10}>
                                        <thead>
                                            <tr>
                                                <th>Number</th>
                                                <th>Bed size</th>
                                                {roles.includes("ROLE_ADMIN") && <th>Delete</th>}
                                                
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {cabinets.map((cabinet => (
                                            <tr>
                                                <td><Link to={`/cabinets/${cabinet.id}`}>{cabinet.number}</Link></td>
                                                <td>{cabinet.bedSize}</td>
                                                {roles.includes("ROLE_ADMIN") &&
                                                
                                                    <td>
                                                        <button type="submit" onClick={() => deleteCabinet(cabinet.id)}>
                                                            Delete
                                                        </button>
                                                    </td>
                                                }
                                            </tr>
                                            )))}
                                            
                                        </tbody>

                                    </table>

                    </td>

                {roles.includes("ROLE_ADMIN") &&
                     <td>
                       
                        <div>
                            <h3>All cabinets</h3>
                            <select value={selectedCabinet} onChange={handleCabinet}>
                                <option value="">Select an option</option>
                                {
                                    allCabinets && allCabinets.map((option) => (
                                        <option key={option.id} value={option.id}>
                                            {option.number} , {option.bedSize}
                                        </option>
                                    ))
                                }
                            </select>
                            <button className="master-button" onClick={addCabinet} >Add cabinet</button>     
                        </div>
                    </td>
                }                             
                   
                </tr>                          

            </tbody>
        </table>      
        </div>
         
        </div>
    );
}
export default Salon;
