
function Address({salon}){
    return(
        <div>
             <p>{salon.salonAddress.city}</p>
             <p>{salon.salonAddress.street}</p>
             <p>{salon.salonAddress.number}</p>   
        </div>
    );
}
export default Address;