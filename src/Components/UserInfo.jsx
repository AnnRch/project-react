import './UserInfo.css';

function UserInfo({user}){
    return(
        <div className="container">
            <div className='sub-container'>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <p>{user.phone}</p>
            {user.gender == 'F' ? <p>Female</p> : <p>Male</p>}
            <p>{user.role}</p>
          </div>  
        </div>
          
    );
}
export default UserInfo;