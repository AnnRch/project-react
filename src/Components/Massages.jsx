
import { useState, useEffect } from 'react';
import { Link, useNavigate } from "react-router-dom";
import './Massage.css';
import {jwtDecode } from 'jwt-decode';

function Massages() {
  const [massages, setMassages] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  let roles = [];
  const token = localStorage.getItem("token");

  if(token){
    roles = jwtDecode(token).roles || [];
  }


useEffect(() => {
  fetch('http://localhost:8082/massages',{
    headers: {'Authorization': `Bearer ${token}`}
  })
  .then(res=>res.json())
  .then(data=>{
    setMassages(data);
    setLoading(false);
    console.log(data);
  })
  .catch(err=>console.log(err));
},[]);


  return (
    <div className="App">
        <div className='link-div'>
           {roles.includes("ROLE_ADMIN") && <Link to="/massages/create">Create New Massage</Link>} 
        </div>
             
     <div className='massages-table'>
        <table border="1" cellPadding={10}>
        <thead>
            <tr>
                <th>Name</th>
                <th>Duration</th>
                <th>Price</th>
                {roles.includes("ROLE_ADMIN") && <th>Update</th>}
                {roles.includes("ROLE_ADMIN") && <th>Delete</th>}
                
            </tr>
        </thead>
        <tbody>
            {massages.map((massage) => (
                <tr key={massage.id}>
                    <td><Link to={`/massages/${massage.id}`}>{massage.name}</Link></td>
                    <td>{massage.duration}</td>
                    <td>{massage.price}</td>
                    {roles.includes("ROLE_ADMIN") &&
                        <td>
                            <button onClick={() => navigate(`/massages/update/${massage.id}`)}>
                                Update
                            </button>
                    </td>
                    }
                    
                    {roles.includes("ROLE_ADMIN") &&
                        <td>
                            <button onClick={() => navigate(`/massages/delete/${massage.id}`)}>
                                Delete
                            </button>
                        </td>
                    }
                </tr>
            ))}
        </tbody>
     </table>
       
     </div>
            
    </div>
  );
}

export default Massages;
