import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from './AuthProvider';
import './LoginForm.css';

function LoginForm(){

    const navigate = useNavigate();
    const { logIn } = useAuth();

    const[userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [loggedIn, setLoggedIn] = useState(false);
    

    const handleLogin = async (e) => {
        e.preventDefault();

        const resp = await fetch(`http://localhost:8082/login`,{
            method: "POST",
            headers: {"Content-Type" : "application/json"},
            body: JSON.stringify({userName, password})
        });


        if(resp.ok){
            const data = await resp.json();
            localStorage.setItem("token", data.token);
            alert("Login successfull");
            console.log("token is : " + localStorage.getItem('token'));
            
            

            // setLoggedIn(true);
            logIn();
            navigate(`/`);
        }
        else {
            alert(`Login failed. Please, contact to administrator: Marina, WhatsApp: +8 983 287-08-00`);
        }
    }; 

    return(
        <div className="login-container">
            <h2>Login</h2>
            <input placeholder="Username" type="email" value={userName}
                onChange={e => setUserName(e.target.value)}>
            </input><br />

            <input placeholder="Password" type="password" value={password}
                onChange={e => setPassword(e.target.value)}>
            </input ><br />
            <button onClick={handleLogin}>Login</button>
        </div>
    )
}
export default LoginForm;