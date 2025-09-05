import { useState, useEffect } from "react";
import './ProblemDetails.css';
import { Link, replace, useNavigate } from 'react-router-dom';

function ProblemDetail({details}){


    const navigate = useNavigate();

    const handleClick = (e)=>{
        e.preventDefault();

    }

    return(
        <div className="error-container">
            <h3>Title: {details.title}</h3>
            <p>Status: {details.status}</p>
            <p>Detail: {details.detail}</p>
            <p>Instance: {details.instance}</p>
            {details.reason && <p>Reason: {details.reason}</p>}
            {details.access_denied_reason && 
                <p>Reason: {details.access_denied_reason}</p>
            }
            {/* <Link to="/login">Login form</Link> */}
            <button onClick={() => navigate(`/login`)}>Login</button>

        </div>
    )
    
}
export default ProblemDetail;