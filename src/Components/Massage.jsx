import UserInfo from "./UserInfo";
import './Master.css';
import './Massage.css';
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from "react-router-dom";

function Massage(){

    const { id } = useParams();
    const [massage, setMassage] = useState({});
    const [masters, setMasters] = useState([]);
    const [loading, setLoading] = useState(true);

    const token = localStorage.getItem("token");

    useEffect(() => {
    fetch(`http://localhost:8082/massages/${id}`,{
        headers: {'Authorization': `Bearer ${token}`}
    })
    .then(res=>res.json())
    .then(data=>{
        setMassage(data);
        setLoading(false);
  })
  .catch(err=>console.log(err));

  console.log("id : "+ id);

  fetch(`http://localhost:8082/massages/${id}/masters`,{
    headers: {'Authorization': `Bearer ${token}`}
  })
    .then(res => res.json())
    .then(data => {
        setMasters(data);
        setLoading(false);
        console.log(data);
    })
    .catch(err => console.log(err));
            

},[]);//empty dependency array = run once

    return(
        <div>
            <div className="master-info">
                <p>{massage.name} , {massage.duration} min , {massage.price} lar</p>
        
            </div>
            
             {masters && masters.map((master) =>
        
                <div className="massageList">
                    <Link to={`/masters/${master.email}`}>{master.name}</Link>
                    <p key={master.id}>{master.name}</p>    
                </div>
              )}

        </div>
    );
}
export default Massage;

