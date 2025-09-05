import React, {useState, useEffect} from 'react';
import { Link } from "react-router-dom";
import { useParams } from 'react-router-dom';
import './AddClient.css';
import * as yup from 'yup';


function UpdateMassageForm(){

    const schema = yup.object().shape({
                name: yup.string().required("Name is required"),
                duration: yup.number().min(20).required("Duration is required"),
                price: yup.number().integer().required("The price is required")
            });

    const {id} = useParams();
    const [massage, setMassage] = useState(
        {name: "", duration: 0, price: 0});
    const [loading, setLoading] = useState(true);
    const [erroes, setErrors] = useState();
    
    const token = localStorage.getItem("token");
    
    useEffect(() => {
        fetch(`http://localhost:8082/massages/${id}`,{
            headers:{'Authorization': `Bearer ${token}`}
        })
        .then(response => response.ok ? response.json() : Promise.reject(response))
        .then(data => {
            setMassage(data);
            setLoading(false);
            console.log("massage : " + massage);
        }).catch(console.error);
    }, [id]);

    const handleChange = e => 
        setMassage  ({...massage, [e.target.name]: e.target.value});

    const handleChangeNumeric = e => 
        setMassage ({...massage, [e.target.name]: +e.target.value});


    async function handleSubmit(e){
        e.preventDefault();
        try{

            await schema.validate(massage, { abortEarly: false });
            setErrors({});

            const response = await fetch(`http://localhost:8082/massages/update/${id}`,{
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(massage),
            });

            if(!response.ok){
                throw new Error("Network response was not ok");
            }

            alert("Created successfully");

            console.log(response);
            console.log(JSON.stringify(massage));
            const data = await response.json();
            console.log("Saved: " + data);   

        }catch(err){

            if(err.name === 'ValidationError'){
                const errObj = {};
                err.inner.forEach(er => {
                   errObj[er.path] = er.message; 
                });
                setErrors(errObj);
            }
            else {
                alert('Error: ' + err.message);
            }

            console.log(err);
        }
    }

    return (
        <div className='client-container'>
            <form onSubmit={handleSubmit} className='client-container'>
                <label>
                    Name:
                    <input name="name" value={massage.name} onChange={handleChange}/>
                </label>
        
                <label>
                    Duration:<input type='number'  name="duration" value={massage.duration} 
                                onChange={handleChangeNumeric}>
                        </input>
                </label>

                <label>
                    Price:<input type='number'  name="price" value={massage.price} 
                                    onChange={handleChangeNumeric}>
                         </input>
                </label>
                
                <button type="submit">Update massage</button>

            </form>    
        </div>
        
    );

}
export default UpdateMassageForm;

