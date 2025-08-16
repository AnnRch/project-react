
import { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import './Client.css';
import { jwtDecode } from 'jwt-decode';

function Clients() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);

  let roles = [];
  let userName = "";
  const token = localStorage.getItem("token");

  if(token){
    roles = jwtDecode(token).roles || [];
    userName = jwtDecode(token).sub || "";
  }

useEffect(() => {

  fetch('http://localhost:8082/clients', {
    headers: {'Authorization': `Bearer ${token}`}
  })
  .then(res=>res.json())
  .then(data=>{
    setClients(data);
    console.log(data);
  })
  .catch(err=>console.log(err));
},[]);//empty dependency array = run once

function deleteClient(email){
  fetch(`http://localhost:8082/clients/delete/${email}`,{
      method: "DELETE",
                headers: {
                  "Content-Type": "application/json",
                  'Authorization': `Bearer ${token}`
                },
  });
    setClients(prev => prev.filter(item => item.email != email));
}

  return (
    <div className="App">
      <div className='div-link'>
        {
          roles.includes("ROLE_ADMIN") && 
           <Link to="/clients/create">Create New Client</Link>
        }
      </div>
       
      <div className='client-table'>
           <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Phone</th>
                        <th>Notes</th>
                        {roles.includes("ROLE_ADMIN") && <th>Remove</th>}
                    </tr>
                </thead>
                <tbody>
                  {clients.map((client) => (
                    <tr key={client.id}>
                      <th><Link to={`/clients/${client.email}`}>{client.name}</Link></th>
                      <th>{client.phone}</th>
                      <th>{client.notes}</th>
                      {roles.includes("ROLE_ADMIN") && 
                        <th>
                          <button type='submit' onClick={() => deleteClient(client.email)}>
                            Cancel
                          </button>
                        </th>
                      }     
                    </tr>
                  ))}
                </tbody>
            </table>
      </div>
    </div>
  );
}

export default Clients;
