
import {Routes, Route, Router} from 'react-router-dom';
import './App.css';
// import {useLocation} from 'react-router-dom';
import Salons from './Components/Salons';
import Client from './Components/Client';
import Clients from './Components/Clients';
import Navbar from './Components/Navbar';
import Master from './Components/Master';
import Cabinet from './Components/Cabinet';
import Masters from './Components/Masters';
import MasterForm from './Components/MasterForm';
import AddClientForm from './Components/AddClientForm';
import UpdateClientForm from './Components/UpdateClientForm';
import DeleteClientForm from './Components/DeleteClientForm';
import Admins from './Components/Admins';
import DeleteMasterForm from './Components/DeleteMasterForm';
import UpdateMasterForm from './Components/UpdateMasterForm';
import Massages from './Components/Massages';
import Massage from './Components/Massage';
import AddMassageForm from './Components/AddMassageForm';
import UpdateMassageForm from './Components/UpdateMassageForm';
import DeleteMassageForm from './Components/DeleteMassageForm';
import Cabinets from './Components/Cabinets';
import UpdateCabinetForm from './Components/UpdateCabinetForm';
import Salon from './Components/Salon';
import AddSalonForm from './Components/AddSalonForm';
import UpdateSalonForm from './Components/UpdateSalonForm';
import DeleteSalonForm from './Components/DeleteSalonForm';
import Appointments from './Components/Appointments';
import Appointment from './Components/Appointment';
import AddAppointmentForm from './Components/AddAppointmentForm';
import PaginatedAppointments from './Components/PaginatedAppointments';
import MasterAvailableTimes from './Components/MasterAvailableTimes';
import AddCabinetForm from './Components/AddCabinetForm';
import Admin  from './Components/Admin';
import AddAdminForm from './Components/AddAdminForm';
import DeleteAdminForm from './Components/DeleteAdminForm';
import UpdateAdminForm from './Components/UpdateAdminForm';
import LoginForm from './Components/LoginForm';
import { AuthProvider } from './Components/AuthProvider';
import { BrowserRouter } from 'react-router-dom';
import { ProtectedRoute } from './Components/ProtectedRoute';
import { Link } from 'react-router-dom';
import { DeleteCabinetForm } from './Components/DeleteCabinetForm';
import UpdateAppointmentForm from './Components/UpdateAppointmentForm';
import AddUserForm from './Components/AddUserForm';
import { useEffect } from 'react';


function App() {

useEffect(() => {
  localStorage.clear();
}, []);

  return (
<div>

    {/* <LoginForm /> */}

    <Routes>

        <Route path="/login" element={<LoginForm />}></Route>

        <Route path="/users/create" element={<AddUserForm />}></Route>

        <Route path="/nav" element={
          <ProtectedRoute>
               <Navbar/>
          </ProtectedRoute>
           
          }>

          </Route>

        {/* <ProtectedRoute>
          <Navbar />
        </ProtectedRoute> */}

        <Route path="/admins" element={
          <ProtectedRoute>
               <Admins />
          </ProtectedRoute>
          }>
          </Route>

        <Route path="/admins/:email" element={<Admin />}></Route>
        <Route path="/admins/create" element={<AddAdminForm />}></Route>
        <Route path="/admins/delete/:email" element={<DeleteAdminForm />}></Route>
        <Route path="/admins/update/:email" element={<UpdateAdminForm />}></Route>


        <Route path="/clients" element={
          <ProtectedRoute>
              <Clients />
          </ProtectedRoute>
          }>
          </Route>


        <Route path="clients/create" element={<AddClientForm />}></Route>
        <Route path="clients/update/:email" element={<UpdateClientForm />}></Route>
        <Route path="clients/delete/:email" element={<DeleteClientForm />}></Route>
        <Route path="/clients/:email" element={<Client />}></Route>
      
        
       
        <Route path="/masters" element={
          <ProtectedRoute>
              <Masters />
          </ProtectedRoute>
          }>
          </Route>
        <Route path="/masters/create" element={<MasterForm />}></Route>
        <Route path="/masters/delete/:email" element={<DeleteMasterForm />}></Route>
        <Route path="/masters/update/:email" element={<UpdateMasterForm />}></Route>
        <Route path="/masters/:email" element={<Master />}></Route>



        <Route path="/massages" element={
          <ProtectedRoute>
              <Massages />
          </ProtectedRoute>
          }>
          </Route>
        <Route path="/massages/create" element={<AddMassageForm />}></Route>
        <Route path="massages/update/:id" element={<UpdateMassageForm />}></Route>
        <Route path="massages/delete/:id" element={<DeleteMassageForm />}></Route>

        <Route path="/massages/:id" element={<Massage />}></Route>

         <Route path="/salons" element={
            <ProtectedRoute>
                <Salons />
            </ProtectedRoute>
          }>
          </Route>

          <Route path="/salons/paginated" element={
            <ProtectedRoute>
              <Salons />
            </ProtectedRoute>
          }>

          </Route>

         <Route path="/salons/create" element={<AddSalonForm />}></Route>
         <Route path="/salons/update/:id" element={<UpdateSalonForm />}></Route>
         <Route path="/salons/delete/:id" element={<DeleteSalonForm />}></Route>
         <Route path="/salons/:id" element={<Salon />}></Route>
          <Route path="/salons/:salonId/cabinets/:cabinetId"
                element={<Cabinet />}></Route>
        


        <Route path="/cabinets" element={
          <ProtectedRoute>
              <Cabinets />
          </ProtectedRoute>
          }>
            </Route>   
        <Route path="/cabinets/:id" element={<Cabinet />}></Route>  
        <Route path="/cabinets/update/:id" element={<UpdateCabinetForm />}></Route> 
        <Route path="/cabinets/create" element={<AddCabinetForm />}></Route> 
        {/* <Route path="/cabinets/delete/:id" element={<DeleteCabinetForm />}></Route> */}

        <Route path="/appointments" element={<Appointments />}></Route>
         <Route path="/appointments/:id" element={<Appointment />}></Route>

        <Route path="/appointments/create" element={<AddAppointmentForm />}></Route>
        {/* <Route path="/appointments/update/:id" element={<UpdateAppointmentForm />}></Route>   */}


        <Route path="/appointments/paginated" element={
          <ProtectedRoute>
              <PaginatedAppointments/>
          </ProtectedRoute>
          }>
          </Route>



        <Route path="/appointments/times/:salonId/:masterEmail/:date" element={<MasterAvailableTimes />}></Route>
      </Routes>
</div>
      
      
  );
}
export default App;
