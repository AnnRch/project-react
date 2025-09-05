
import { useState, useEffect } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { jwtDecode } from 'jwt-decode';

function Salons() {
  const [salons, setSalons] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();


  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const pageSize = 3;

  const [sortField, setSortField] = useState("dateDTO");
  const [sortOrder, setSortOrder] = useState("desc");



  let roles = [];
  const token = localStorage.getItem("token");

  if(token){
    roles = jwtDecode(token).roles || [];
  }


useEffect(() => {

  fetch(`http://localhost:8082/salons/paginated?page=${page}&size=${pageSize}&sortBy=${sortField}&direction=${sortOrder}`,{
    headers:{'Authorization': `Bearer ${token}`}
  })
  .then(res=>res.json())
  .then(data=>{
    setSalons(data.content);
    setTotalPages(data.totalPages);
    setLoading(false);
    console.log(data);
  })
  .catch(err=>console.log(err));
},[page, sortField, sortOrder]);//empty dependency array = run once


const handleSort = (field) => {
    if(field === sortField){
        setSortOrder(prev => (prev === "asc" ? "desc" : "asc"));
    }
    else {
        setSortField(field);
        setSortOrder("asc");
    }
    console.log(sortField);
};

  return (
    <div className="App">
        <div className='table-div'>
          <p className='link-para'>
              {roles.includes("ROLE_ADMIN") && <Link to="/salons/create">Create New Salon</Link>}    
          </p>
            <table border="1" cellPadding={10}>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>City</th>
                    <th>Street</th>
                    <th>Number</th>
                    <th>Open time</th>
                    <th>Closed time</th>
                    {roles.includes("ROLE_ADMIN") && <th>Update info</th>}
                     {roles.includes("ROLE_ADMIN") && <th>Delete</th>}
                </tr>
            </thead>
            <tbody>
            {salons.length === 0 ? (
                        <tr><td colSpan="11">Loading...</td></tr>
                    )
                    :
            (
                salons.map((salon) => (
                    <tr key={salon.id}>
                        <td><Link to={`/salons/${salon.id}`}>{salon.name}</Link></td>   
                        <td>{salon.city}</td>
                        <td>{salon.street}</td>
                        <td>{salon.number}</td>
                        <td>{salon.openTimeDTO}</td>
                        <td>{salon.closedTimeDTO}</td> 
                        {roles.includes("ROLE_ADMIN") &&
                            <td>
                            <button type="submit" onClick={()=> navigate(`/salons/update/${salon.id}`)}>
                                Update
                            </button>
                            </td>
                        }
                        
                        {roles.includes("ROLE_ADMIN") &&
                            <td>
                                <button type="submit" onClick={() => navigate(`/salons/delete/${salon.id}`)}>
                                    Delete
                                </button>
                                
                            </td>
                        }
        
                    </tr>
                )))}
            </tbody>
        </table>
        </div>

        <div>
            <button onClick={() => setPage(p => Math.max(p - 1, 0))} 
                    disabled={page === 0}>
                Prev        
            </button>
            <span>Page {page + 1} of {totalPages}</span>
            <button onClick={() => setPage(p => Math.min(p + 1, totalPages - 1))}
                    disabled={page >= totalPages - 1}>
                 Next           
            </button>
        </div>

    </div>
  );
}

export default Salons;
