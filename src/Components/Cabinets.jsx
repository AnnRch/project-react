
import { useState, useEffect } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { jwtDecode } from 'jwt-decode';

function Cabinets() {
  const [cabinets, setCabinets] = useState([]);
  const [salon, setSalon] = useState({});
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
  fetch('http://localhost:8082/cabinets',{
    headers:{'Authorization': `Bearer ${token}`}
  })
  .then(res=>res.json())
  .then(data=>{
    setCabinets(data);
    setLoading(false);
    console.log(data);
  })
  .catch(err=>console.log(err));
},[]);


async function getSalon(salonID){
    try{
        await fetch(`http://localhost:8082/salons/${salonID}`,{
            headers:{'Authorization': `Bearer ${token}`}
        })
            .then(resp => resp.json())
            .then(data => {
                setSalon(data);
                console.log(salon);
            }) 
    }catch(err){
        console.log(err);
    }
}

  return (
    <div className="App">
        <div className='div-link'>
            {roles.includes("ROLE_ADMIN") && 
                <Link to="/cabinets/create">Create New Cabinet</Link>
            }
            
        </div>
        
        <table>
            <thead>
                <tr>
                    <th>Cabinet number</th>
                    <th>Bed size</th>
                    <th>Salon</th>
                    {roles.includes("ROLE_ADMIN") && <th>Update</th>}
                    {roles.includes("ROLE_ADMIN") && <th>Delete</th>}
                </tr>
            </thead>
            <tbody>
                {cabinets.length === 0 ? (
                    <td colSpan={11}>Loading ...</td>
                ):(
                    cabinets.map(cabinet => (
                        <tr key={cabinet.id}>
                           <td>{cabinet.number}</td>
                           <td>{cabinet.bedSize}</td>
                        
                           <td><button type="submit" 
                                       disabled={!cabinet.salonID} 
                                    onClick={() => navigate(`/salons/${cabinet.salonID}`) }>                               
                                    Salon {cabinet.salonID}
                                </button>
                            </td> 
                            {roles.includes("ROLE_ADMIN") &&
                                <td>
                                    <button type="submit" onClick={() => navigate(`/cabinets/update/${cabinet.id}`)}>
                                        Update
                                    </button>
                                </td>
                            }   
                            {/* {roles.includes("ROLE_ADMIN") &&
                                <td>
                                    <button type="submit" onClick={() => navigate(`/cabinets/delete/${cabinet.id}`)}>
                                        Delete
                                    </button>
                                </td>
                            }    */}
                        </tr>
                    ))
                )
            }
            </tbody>
        </table>
        
    </div>
  );
}

export default Cabinets;
