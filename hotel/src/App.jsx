import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import BackComponent from './components/BackComponent';
import RegComponent from './components/RegComponent';
import LoginComponent from './components/LoginComponent';
import SearchComponent from './components/SearchComponent';
import ForgotComponent from './components/ForgotComponent';
import RestpasswordComponent from './components/RestpasswordComponent';
import AdminloginComponent from './components/AdminloginComponent';
import DashboardComponent from './components/DashboardComponent';
import AddComponent from './components/AddComponent';
import HotelListComponent from './components/HotelListComponent';
import UpdateComponent from './components/UpdateComponent';
import BookingComponent from './components/BookingComponent';
import BooknowComponent from './components/BooknowComponent';
import BookingdetailsComponent from './components/BookingdetailsComponent';
import PaymentComponent from './components/PaymentComponent';
import SuccessfullComponent from './components/SuccessfullComponent';
import QrComponent from './components/QrComponent';
import DeleteComponent from './components/DeleteComponent';
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<BackComponent />} />
        <Route path="/register" element={<RegComponent />} />
        <Route path="/login" element={<LoginComponent />} />
        <Route path="/search" element={<SearchComponent />} />
        <Route path="/forgot" element={<ForgotComponent />} />
        <Route path="/reset" element={<RestpasswordComponent />} />
        <Route path="/admin" element={<AdminloginComponent/>}/>
        <Route path="/dashboard" element={<DashboardComponent/>}/>
        <Route path='/add' element={<AddComponent/>}/>
        <Route path='/remove' element={<HotelListComponent/>}/>
        <Route path='/update/:id' element={<UpdateComponent/>}/>
        <Route path='/booking' element={<BookingComponent/>}/>
        <Route path='/now' element={<BooknowComponent/>}/>
        <Route path='/detail' element={<BookingdetailsComponent/>}/>
        <Route path='/proceed' element={<PaymentComponent/>}/>
        <Route path='/paymentqrcode' element={<SuccessfullComponent/>}/>
        <Route path='/Qr' element={<QrComponent/>}/>
        <Route path='/delete/:id' element={<DeleteComponent />} />
      </Routes>
    </Router>
  );
}

export default App;
