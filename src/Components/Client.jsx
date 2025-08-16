import UserInfo from "./UserInfo";
import './Client.css';
import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

function Client(){

    const {email} = useParams();
    const [client, setClient] = useState({});
    const [loading, setLoading] = useState(true);


    let roles = [];
    let userName = "";
    const token = localStorage.getItem("token");
    if(token){
        roles = jwtDecode(token).roles || [];
        userName = jwtDecode(token).sub || "";
    }

    useEffect(() => {
    
    fetch(`http://localhost:8082/clients/${email}`,{
        headers:{'Authorization': `Bearer ${token}`}
    })
    .then(res=>res.json())
    .then(data=>{
        setClient(data);
        setLoading(false);
  })
  .catch(err=>console.log(err));
},[]);//empty dependency array = run once
    

    return(
        <div className="container">
            <UserInfo user={client} /> 
             <p className="paragraph">Notes: {client.notes} </p>
            {  userName === client.name &&
                <Link to={`/clients/update/${client.email}`}>
                    Update current client
                </Link>
            }
        </div>
    );
}
export default Client;
