import './App.css';
import { Routes,Route, useLocation, Navigate} from 'react-router-dom';
import RegistrationComponent from './Components/RegistrationComponent';
import LoginComponent from './Components/LoginComponent';
import HomeComponent from './Components/HomeComponent';
import NormalNavBarComponent from './NavBars/NormalNavBarComponent';
import HomeNavbarComponent from './NavBars/HomeNavbarComponent';
import HotelsListComponent from './Components/HotelsListComponent';
import BookingRoomComponent from './Components/BookingRoomComponent';
import BookingsListComponent from './Components/BookingsListComponent';
import RescheduleBookingComponent from './Components/RescheduleBookingComponent';
import AddReviewsComponent from './Components/AddReviewsComponent';
import ViewReviewsComponent from './Components/ViewReviewsComponent';

function App() {
  const location = useLocation();
  let navbar;

  if(location.pathname === "/register" || location.pathname === "/login"){
    navbar = <NormalNavBarComponent/>;
  }
  else {
    navbar = <HomeNavbarComponent/>;
  }

  return (
    <div>
      {navbar}
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/register" element={<RegistrationComponent/>}></Route>
        <Route path="/login" element={<LoginComponent/>}></Route>
        <Route path="/home" element={<HomeComponent/>}></Route>
        <Route path="/hotels" element={<HotelsListComponent/>}></Route>
        <Route path="/bookRoom" element={<BookingRoomComponent/>}></Route>
        <Route path="/bookings" element={<BookingsListComponent/>}></Route>
        <Route path="/reschedule" element={<RescheduleBookingComponent/>}></Route>
        <Route path="/addreview" element={<AddReviewsComponent/>}></Route>
        <Route path="/viewreviews" element={<ViewReviewsComponent/>}></Route>
      </Routes>
    </div>
  );
}
export default App;
