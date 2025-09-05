import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from './AuthProvider';
import './LoginForm.css';
import ProblemDetail from "./ProblemDetail";
import { Link } from "react-router-dom";

function LoginForm(){

    const navigate = useNavigate();
    const { logIn } = useAuth();

    const[userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [loggedIn, setLoggedIn] = useState(false);
    const [error, setError] = useState(
        {title: "", status: 0, detail: ""}
    );
    

    const handleCreateAccount = (e) => {
        e.preventDefault(); 
        // alert('here');
        console.log("error : " + error === true);
        navigate(`/nav`);   
    }

    const handleLogin = async (e) => {
        e.preventDefault();

            const resp = await fetch(`http://localhost:8082/login`,{
            method: "POST",
            headers: {"Content-Type" : "application/json"},
            body: JSON.stringify({userName, password})
        });

        if(!resp.ok){
            const err = await resp.json();
            console.log("error status: " + err.status);
            console.log("error title: " + err.title);
            setError(err);
            alert(`Login failed. Please, contact to administrator: Marina, WhatsApp: +8 983 287-08-00`);
        }

        else{
            const data = await resp.json();
            localStorage.setItem("token", data.token);
            alert("Login successfull");
            console.log("token is : " + localStorage.getItem('token'));
            
            // setLoggedIn(true);
            logIn();
            navigate(`/nav`,{replace: true});
        } 

        console.log("Error: " + error);
                
    }; 

    if(error.status === 401) return (
         <div>
        <h2>Error!</h2>
         <ProblemDetail details={error}/>   
    </div>
    );
   
    return( 
        <div className="login-container">
            {/* <form> */}
                <h2>Login</h2>
            <input placeholder="Username" type="email" value={userName}
                onChange={e => setUserName(e.target.value)}>
            </input><br />

            <input placeholder="Password" type="password" value={password}
                onChange={e => setPassword(e.target.value)}>
            </input ><br />
            <div className="div-buttons">
                <button onClick={handleLogin}>Login</button>
                {/* <Link to='/users/create'>Create account</Link> */}
                <button onClick={handleCreateAccount}>Create account</button>
            </div>
            {/* </form> */}
        </div>
    )
}
export default LoginForm;