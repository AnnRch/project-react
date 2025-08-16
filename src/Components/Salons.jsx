
import { useState, useEffect } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { jwtDecode } from 'jwt-decode';

function Salons() {
  const [salons, setSalons] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  let roles = [];
  const token = localStorage.getItem("token");

  if(token){
    roles = jwtDecode(token).roles || [];
  }

useEffect(() => {

  fetch('http://localhost:8082/salons',{
    headers:{'Authorization': `Bearer ${token}`}
  })
  .then(res=>res.json())
  .then(data=>{
    setSalons(data);
    setLoading(false);
    console.log(data);
  })
  .catch(err=>console.log(err));
},[]);//empty dependency array = run once


  return (
    <div className="App">
        <div className='table-div'>
            <table border="1" cellPadding={10}>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>City</th>
                    <th>Street</th>
                    <th>Number</th>
                    <th>Open time</th>
                    <th>Closed time</th>
                    {roles.includes("ROLE_ADMIN") && <th>Update info</th>}
                     {roles.includes("ROLE_ADMIN") && <th>Delete</th>}
                </tr>
            </thead>
            <tbody>
                {salons.map((salon) => (
                    <tr key={salon.id}>
                        <td><Link to={`/salons/${salon.id}`}>{salon.name}</Link></td>   
                        <td>{salon.city}</td>
                        <td>{salon.street}</td>
                        <td>{salon.number}</td>
                        <td>{salon.openTimeDTO}</td>
                        <td>{salon.closedTimeDTO}</td> 
                        {roles.includes("ROLE_ADMIN") &&
                            <td>
                            <button type="submit" onClick={()=> navigate(`/salons/update/${salon.id}`)}>
                                Update
                            </button>
                            </td>
                        }
                        
                        {roles.includes("ROLE_ADMIN") &&
                            <td>
                                <button type="submit" onClick={() => navigate(`/salons/delete/${salon.id}`)}>
                                    Delete
                                </button>
                                
                            </td>
                        }
        
                    </tr>
                ))}
            </tbody>
        </table>
        </div>
        <p className='link-para'>
            {roles.includes("ROLE_ADMIN") && <Link to="/salons/create">Create New Salon</Link>}    
        </p>
    </div>
  );
}

export default Salons;
