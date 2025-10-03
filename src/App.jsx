import React, { useState } from 'react';
import {BrowserRouter as Router,Routes, Route} from 'react-router-dom'
import Navbar from './componats/Navbar'
import Home from './componats/Home'
import Pagenotfound from './componats/Pagenotfound'
import Model from './componats/Model'
import Service from './componats/Service'
import CarDetails from './componats/CarDetails'
import Booking from './componats/Booking'
import SignUp from './Pages/SignUp'
import AdminLogin from './Pages/AdminLogin'
import AdminDashboard from './Pages/AdminDashboard'
import AddCar from './Pages/AddCar'
import BookingTable from "./componats/BookingTable";
import ProtectedRoute from './componats/ProtectedRoute'
import Login from './Pages/Login'
import Footer from './section/Footer';

const App = () => {
    const [searchTerm, setSearchTerm] = useState("");

  return (
    <Router>
      <Navbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/Model' element={<Model searchTerm={searchTerm} />}/>
        <Route path='/service' element={<Service/>}/>
        {/* <Route path='/gallary' element={<BookingTable/>}/> */}
        <Route path='/cars/:id' element={<CarDetails/>}/>
        <Route path="/booking/:id" element={<Booking/>} />
         <Route path="/bookings" element={<BookingTable />} />
        <Route path="/signup" element={<SignUp/>} />
         <Route path='/login' element={<Login/>}/>


        {/* Admin Routes */}
        <Route path="/admin-login" element={<AdminLogin/>} />
        <Route path="/admin" element={
          <ProtectedRoute>
            <AdminDashboard/>
          </ProtectedRoute>
        }/>
        <Route path="/admin/add-car" element={
          <ProtectedRoute>
            <AddCar/>
          </ProtectedRoute>
        }/>

        <Route path='*' element={<Pagenotfound/>}/>
      </Routes>

      <Footer/>
    </Router>
  )
}

export default App
