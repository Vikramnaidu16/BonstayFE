import axios from "axios";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function BookingsListComponent(){
    const location = useLocation();
    const { bookingsList } = location.state || {};
    const navigate = useNavigate();
    const [showModel, setShowModel] = useState(false);
    const [bookingId, setBookingId] = useState(null);

    const handleReschedule = (bookingId) => {
        navigate("/reschedule",{state : { bookingId }});
    }

    const handleCancelClick = (bookingId) => {
        setBookingId(bookingId);
        setShowModel(true);
    }

    const handleCancelConfirm = () => {
        const bookingIdInt = parseInt(bookingId, 10);
        axios.delete(`http://localhost:8200/bonstay/deletebooking/${bookingIdInt}`).then((response) => {
            console.log(response.data);
            setShowModel(false);
            setBookingId(null);
        })
    }

    const handleNo = () => {
        setShowModel(false);
        setBookingId(null);
    }

    return(
        <>
        {bookingsList ? (
            bookingsList.map((booking) => (
                <div className="bookingsList">
                    <h2 style={{textAlign:"center"}}>{booking.hotelId}</h2>
                    <p>Hotel Name : {booking.hotelName}</p>
                    <p>Start Date : {booking.startDate}</p>
                    <p>End Date : {booking.endDate}</p>
                    <span>No Of Persons : {booking.noOfPersons}</span><span style={{paddingLeft:"20px"}}>No Of Rooms : {booking.noOfRooms}</span>
                    <p>Type Of Room : {booking.typeOfRoom}</p>
                    <button style={{paddingLeft:"95px", paddingRight:"93px", borderRadius:"5px"}} onClick={() => handleReschedule(booking.bookingId)}>Reschedule</button><br></br>
                    <button style={{paddingLeft:"110px", paddingRight:"108px", marginTop:"10px", borderRadius:"5px"}} onClick={() => handleCancelClick(booking.bookingId)}>Cancel</button>
                </div>
            ))):(
                <h1>No Bookings are Available</h1>
            )
        }
        {
            showModel && (
                <div className="modal">
                    <div className="modal-content">
                        <p>Are you sure you want to cancel the booking</p>
                        <button onClick={handleCancelConfirm}>Yes</button>
                        <button onClick={handleNo}>No</button>
                    </div>
                </div>
            )
        }
        </>
    )
}
export default BookingsListComponent;