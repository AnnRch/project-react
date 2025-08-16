import UserInfo from "./UserInfo";
import './Master.css';
import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import { da } from "date-fns/locale";

function MasterAvailableTimes(){

    const {salonId, date, masterEmail} = useParams();
   
    const [times, setTimes] = useState([]);
    const [salon, setSalon] = useState("");
    const [master, setMaster] = useState("");
    const [loading, setLoading] = useState(true);

    const token = localStorage.getItem("token");

    useEffect(() => {

        fetch(`http://localhost:8082/appointments/times/${salonId}/${masterEmail}/${date}`,{
            headers:{'Authorization': `Bearer ${token}`}
        })
            .then(resp => resp.json())
            .then(data => {
                 setTimes(data); 
                  console.log(times);
            })
            .catch(err => console.log(err));
    
    }, []);

    useEffect(() => {
        fetch(`http://localhost:8082/salons/${salonId}`,{
            headers:{'Authorization': `Bearer ${token}`}
        })
            .then(resp => resp.json())
            .then(data => {
                setSalon(data);
            })
            .catch(err => console.log(err));
    }, []);


    useEffect(() => {
        fetch(`http://localhost:8082/masters/${masterEmail}`,{
            headers:{'Authorization': `Bearer ${token}`}
        })
            .then(resp => resp.json())
            .then(data => {
                setMaster(data);
            })
            .catch(err => console.log(err));
    },[]);

    function formatTime(t){
        const [hours, minutes] = t.split(":");
        const date = new Date();
        date.setHours(hours, minutes);
        return date.toLocaleTimeString([],{hour: '2-digit', minute: '2-digit'});
    }       
    
    return(
        <div className="master-available-container">
            <div className="master-info">
            <p>Salon: <Link to={`/salons/${salon.id}`}>{salon.name}</Link></p><br/>
            <p>Master: <Link to={`/masters/${master.email}`}>{master.name}</Link>
            </p><br/>
            <p>Date: {date}</p><br/>
            </div>

            <ul className="time-list">
                {times.map((time, index) => (
                    <li key={index}>{formatTime(time)}</li>
                ))}
            </ul>
        </div>
    );
}
export default MasterAvailableTimes;
