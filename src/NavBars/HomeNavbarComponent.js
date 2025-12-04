import axios from "axios";
import { useNavigate } from "react-router-dom";

const HomeNavbarComponent = () => {
    const navigate = useNavigate();

    const handlehotels = (event) =>{
        event.preventDefault();
        axios.get("http://localhost:8200/bonstay/allhotels").then((response) => {
            navigate("/hotels", {state: { hotelsList: response.data }});
        })
    }

    const handleBookings = (event) => {
        event.preventDefault();
        axios.get("http://localhost:8200/bonstay/bookingslist").then((response) => {
            navigate("/bookings", {state : { bookingsList : response.data }});
        })
    }

    return(
        <>
        <nav style={{backgroundColor:"brown", height:"40px"}}>
            <span style={{fontSize:"30px", color:"white", paddingLeft:"10px"}}><i>BonStay</i></span>
            <a href="/home" style={{color:"white", textDecoration:"none", paddingLeft:"1130px"}}>Home</a>
            <a href="/hotels" style={{color:"white", textDecoration:"none", paddingLeft:"20px"}} onClick={handlehotels}>Hotels</a>
            <a href="/bookings" style={{color:"white", textDecoration:"none", paddingLeft:"20px"}} onClick={handleBookings}>Bookings</a>
            <a href="/login" style={{color:"white", textDecoration:"none", paddingLeft:"20px"}}>Logout</a>
        </nav>
        </>
    )
}
export default HomeNavbarComponent;