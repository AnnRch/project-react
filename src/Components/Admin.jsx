import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import './Admin.css';


function Admin(){

    const [admin, setAdmin] = useState({});
    const navigate = useNavigate();
    const {email} = useParams();
    const token = localStorage.getItem("token");

    useEffect(() => {
        try{
            fetch(`http://localhost:8082/admins/${email}`,{
                headers:{'Authorization': `Bearer ${token}`}
            }) 
                .then(resp => resp.json())   
                .then(data => {
                    setAdmin(data);
                    console.log(data);
                })
        }catch(err){
            console.log(err);
        }

    }, []);

    return(
       <div className="container">
            <h3>Name: {admin.name}</h3>
            <p>Email: {admin.emal}</p>
            <p>Phone: {admin.phone}</p>
            <p>{admin.gender}</p>
            <p>WhatsApp: {admin.whats_app}</p>
            <p>
                {admin.role}
            </p>
       </div>     
    );
}
export default Admin;