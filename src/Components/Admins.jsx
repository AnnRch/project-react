import { useNavigate } from "react-router-dom";
import Admin from "./Admin";
import {useState, useEffect} from 'react';
import { Link } from "react-router-dom";
import './AddClient.css';
import { jwtDecode } from 'jwt-decode';


function Admins(){

    const [admins, setAdmins] = useState([]);
    const navigate = useNavigate();

    let roles = [];
    const token = localStorage.getItem("token");

   if(token) {
       const decoded = jwtDecode(token);
       roles = decoded.roles || [];
      }

    useEffect(() => {

    
        fetch(`http://localhost:8082/admins`,{

            method: "GET",
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })
            .then(response => response.json())
            .then(data => {
                setAdmins(data);
                console.log(data);
            })
            .catch(err => console.error(err));     
    }, []);

    return(
        <div>
            <div className="div-link">
                {roles.includes("ROLE_ADMIN") && <Link to="/admins/create">Create admin</Link>}
            </div>
            
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Phone</th>
                        <th>WhatsApp</th>
                        {roles.includes("ROLE_ADMIN") && <th>Update</th>}
                        {roles.includes("ROLE_ADMIN") && <th>Delete</th>}
                    </tr>
                </thead>
                <tbody>
                    {admins.length === 0 ? (
                        <tr>
                            <th colSpan={11}>Loading...</th>
                        </tr>
                    ):(
                        admins.map((admin) => (
                            <tr key={admin.id}>
                                <td><Link to={`/admins/${admin.email}`}>{admin.name}</Link></td>
                                <td>{admin.phone}</td>
                                <td>{admin.whatsApp}</td>
                                <td>
                                   {roles.includes("ROLE_ADMIN") && 
                                        <button onClick={() => navigate(`/admins/update/${admin.email}`)}>
                                            Update
                                        </button>
                                    }
                                </td>
                                <td>
                                    {roles.includes("ROLE_ADMIN") && 
                                        <button onClick={() => navigate(`/admins/delete/${admin.email}`)}>
                                            Delete
                                        </button>
                                    }
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );

}
export default Admins;