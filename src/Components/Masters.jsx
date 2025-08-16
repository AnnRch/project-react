
import { useState, useEffect } from 'react';
import { Link, useNavigate } from "react-router-dom";
import './Master.css';
import { jwtDecode } from 'jwt-decode';

function Masters() {
  const [masters, setMasters] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  let roles = [];
  const token = localStorage.getItem("token");

  if(token){
    roles = jwtDecode(token).roles || [];
  }

useEffect(() => {
// const fetchData = async () => {
  fetch('http://localhost:8082/masters',{
    headers: {'Authorization': `Bearer ${token}`}
  })
  .then(res=>res.json())
  .then(data=>{
    setMasters(data);
    setLoading(false);
    console.log(data);
  })
  .catch(err=>console.log(err));
},[]);//empty dependency array = run once

async function updateMaster(email){
    try{
        const response = await fetch(`http://localhost:8082/masters/update/${email}`,{
        method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(masters)
    })
    console.log(response);
            const data = await response.json();
            console.log("Saved: " + data);
    }
        catch(err){
            console.log(err);
        }
}

async function deleteMaster(email){
    try{
        const response = await fetch(`http://localhost:8082/delete/${email}`,{
            method: "DELETE",
            headers: {'Authorization': `Bearer ${token}`}
        })
        setMasters(prev => prev.filter(item => item.email != email));

    }catch(err){
        console.log(err);
    }
}

  return (
    <div className="masters-container">
        <table>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Phone</th>
                    {roles.includes("ROLE_ADMIN") &&  <th>Update</th>}
                    {roles.includes("ROLE_ADMIN") &&  <th>Remove</th>}
                </tr>
            </thead>
            <tbody>
                 { masters.length === 0 ? 
                    (
                        <tr><td colSpan="11">Loading...</td></tr>
                    )
                    :(masters.map((master) => (
                        <tr key={master.id}>
                            <td><Link to={`/masters/${master.email}`}>{master.name}</Link></td>
                            <td>{master.phone}</td>
                            
                                {roles.includes("ROLE_ADMIN") &&
                                <td>
                                    <button  onClick={() => navigate(`/masters/update/${master.email}`)}>
                                        Update
                                    </button>
                                 </td>
                                }
                            
                            
                                { roles.includes("ROLE_ADMIN") && 
                                <td>
                                    <button onClick={()=> navigate(`/masters/delete/${master.email}`)}>
                                        Remove
                                    </button>
                                 </td>           
                                }        
                            
                       </tr>        
                    )))
                }
            </tbody>
        </table>
        {roles.includes("ROLE_ADMIN") && 
            <Link to="/masters/create">Create New Master</Link>
        }
    </div>
  );
}

export default Masters;
