import UserInfo from "./UserInfo";
import './Master.css';
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

function Cabinet(){

    const { id } = useParams();
    const [cabinet, setCabinet] = useState({});
    const [salon, setSalon] = useState([]);
    const [loading, setLoading] = useState(true);

    let roles = [];
    let userName = "";
    const token = localStorage.getItem("token");

    if(token){
        roles = jwtDecode(token).roles || [];
        userName = jwtDecode(token).sub || "";
    }

    useEffect(() => {
    
    fetch(`http://localhost:8082/cabinets/${id}`,{
        headers:{'Authorization': `Bearer ${token}`}
    })
    .then(res=>res.json())
    .then(data=>{
        setCabinet(data);
        setLoading(false);
  })
  .catch(err=>console.log(err));

  console.log("id : "+ id);

  fetch(`http://localhost:8082/cabinets/${id}/salons`,{
    headers:{'Authorization': `Bearer ${token}`}
  })
    .then(res => res.json())
    .then(data => {
        setSalon(data);
        setLoading(false);
        console.log(data);
    })
    .catch(err => console.log(err));
            

},[]);//empty dependency array = run once

    return(
        <div>
            <div className="master-info">
                <p>Number: {cabinet.number} , bed size: {cabinet.bedSize} ,  
                   salon: <Link to={`/salons/${salon.id}`}>{salon.name}</Link> 
                </p>
                {roles.include("ROLE_ADMIN") &&
                    <Link to={`/cabinets/update/${cabinet.id}`}>Update current cabinet</Link>
                } 
            </div>

        </div>
    );
}
export default Cabinet;

