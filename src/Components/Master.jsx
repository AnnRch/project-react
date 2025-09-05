import UserInfo from "./UserInfo";
import './Master.css';
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

function Master(){

    const { email } = useParams();
    const [master, setMaster] = useState({});
    const [massages, setMassages] = useState([]);
    const [allMassages, setAllMassages] = useState([]);
    const [selectedValue, setSelectedValue] = useState('');
    const [loading, setLoading] = useState(true);


    let roles =[];
    let sub = "";
    const token = localStorage.getItem("token");

    if(token){
        const decode = jwtDecode(token);
        roles = decode.roles || [];
        sub = decode.sub || "";
    }

    useEffect(() => {
        // const fetchData = async () => {
    fetch(`http://localhost:8082/masters/${email}`,{
        headers: {'Authorization': `Bearer ${token}`}
    })
    .then(res=>res.json())
    .then(data=>{
        setMaster(data);
        setLoading(false);
  })
  .catch(err=>console.log(err));

  console.log("email : "+ email);

  fetch(`http://localhost:8082/masters/${email}/massages`,{
    headers: {'Authorization': `Bearer ${token}`}
  })
    .then(res => res.json())
    .then(data => {
        setMassages(data);
        setLoading(false);
        console.log(data);
    })
    .catch(err => console.log(err));

    fetch(`http://localhost:8082/massages`,{
        headers: {'Authorization': `Bearer ${token}`}
    })
        .then(res => res.json())
        .then(data =>{
              setAllMassages(data);
              setLoading(false);
              console.log(data);
        })
            

},[allMassages]);//empty dependency array = run once

const handleChange = (e) => {
    setSelectedValue(e.target.value);
};

async function handleSubmit(e){
        e.preventDefault();
        try{

            const response = await fetch(`http://localhost:8082/masters/${email}/massages/add/${selectedValue}`,{
                method: "PATCH",
                headers: {
                            "Content-Type": "application/json",
                            'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(master)
            });
            console.log(response);
            const data = await response.json();
            console.log("Saved: " + data);

        }catch(err){
            console.error(err);
        }
        console.log(selectedValue);
    }

    async function deleteMassage(id){
        // e.preventDefault();
        try{
            const response = await fetch(`http://localhost:8082/masters/${email}/massages/delete/${id}`,{
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    'Authorization': `Bearer ${token}`
                },
                
            });
        
            setMassages(currentMassages => 
                currentMassages.filter(massage => massage.id != id));
            
            
        }catch(err){
            console.error(err);
        }
    }

    return(
        <div className="general-container">
            <div className="master-info">
            
            <Link to='/users/create'>Create link</Link>
                 <UserInfo user={master} /> 
                {roles.includes("ROLE_ADMIN")  && <Link to={`/masters/delete/${master.email}`}>Delete current master</Link>}
                {sub === master.email && <Link to={`/masters/update/${master.email}`}>Update current master</Link>}
            </div>
            <div className="table-div">
                <table>
                <thead>
                    <tr>
                        <th>Massage</th>
                        {roles.includes("ROLE_ADMIN") && <th>Delete</th>}
                    </tr>
                </thead>
                
                <tbody>
                    { massages.length === 0 ? 
                    (
                        <tr><td colSpan="11">Loading...</td></tr>
                    )
                    :(
                        massages.map((massage => (
                            <tr key={massage.id}>
                                <td>{massage.name}</td>
                               
                                    {roles.includes("ROLE_ADMIN") && 
                                        <td>
                                            <button className="master-button" type="submit"
                                                onClick={() => deleteMassage(massage.id)}>
                                                Delete
                                            </button>
                                        </td>
                                    }

                            </tr>

                        )))
                    ) }
                    {roles.includes("ROLE_ADMIN") &&
                        <tr>
                            <td>
                                <h3>All massages</h3>
                                        <select value={selectedValue} onChange={handleChange}>
                                            <option value="">Select an option</option>
                                    {
                                        allMassages && allMassages.map((option) => (
                                            <option key={option.id} value={option.id}>
                                                {option.name},{option.duration} min, {option.price} lar
                                            </option>
                                        ))
                                    }
                                        </select>
                            </td>
                            <td> 
                                <button className="master-button" onClick={handleSubmit} >
                                    Add massage
                                </button>
                            </td>
                        </tr>
                    }
                </tbody>
            </table>
            </div>
        </div>
    );
}
export default Master;
