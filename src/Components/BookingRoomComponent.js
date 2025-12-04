import { useState } from "react";
import validateField from "../Validations/Validations";
import { useLocation } from "react-router-dom";
import axios from "axios";
import BookingRoomSuccessComponent from "./BookingRoomSuccessComponent";

const initialBookingFormData = {
    startDate: "",
    endDate: "",
    noOfPersons: "",
    noOfRooms: "",
    typeOfRoom: ""
}

function BookingRoomComponent(){
    const location = useLocation();
    const { userId, hotelId, hotelName} = location.state || {};
    const [bookingFormData, setBookingFormData] = useState(initialBookingFormData);
    const [bookingFormErrors, setBookingFormErrors] = useState(initialBookingFormData);
    const [bookingRoomSuccess, setBookingRoomSuccess] = useState("");

    const handleChange = (event) => {
        const {name, value} = event.target;
        var fieldValue = value;
        setBookingFormData({ ...bookingFormData, [name] : fieldValue });
        const error = validateField(name, fieldValue, bookingFormData);
        setBookingFormErrors({ ...bookingFormErrors, [name] : error });
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        console.log({ ...bookingFormData, userId, hotelId, hotelName });
        const newBookingFormErrors = {};
        Object.keys(bookingFormData).forEach((fieldName) => {
            newBookingFormErrors[fieldName] = validateField(fieldName, bookingFormData[fieldName], bookingFormData); 
        })
        setBookingFormErrors(newBookingFormErrors);
        if(Object.values(newBookingFormErrors).some((error) => error)){
            return;
        }
        axios.post("http://localhost:8200/bonstay/booking", { ...bookingFormData, userId, hotelId, hotelName }).then((response) => {
            console.log(response.data);
            setBookingRoomSuccess(response.data);
            setBookingFormData(initialBookingFormData);
            setBookingFormErrors({});
        })
    }

    return(
        <>
        <div>
            {bookingRoomSuccess ? (<BookingRoomSuccessComponent success={bookingRoomSuccess}/>):(
                <form className="bookingform" onSubmit={handleSubmit}>
                    <h1 style={{paddingLeft:"80px"}}><i>Book a Room</i></h1>
                    <label>Start Date</label><br></br>
                    <input type="date" style={{paddingRight:"210px", borderRadius:"5px"}} id="startDate" name="startDate" value={bookingFormData.startDate} onChange={handleChange}></input><br></br>
                    {bookingFormErrors.startDate && <span className="error">{bookingFormErrors.startDate}</span>}<br></br>
                    <label>End Date</label><br></br>
                    <input type="date" style={{paddingRight:"210px", borderRadius:"5px"}} id="endDate" name="endDate" value={bookingFormData.endDate} onChange={handleChange}></input><br></br>
                    {bookingFormErrors.endDate && <span className="error">{bookingFormErrors.endDate}</span>}<br></br>
                    <label>No Of Persons</label><br></br>
                    <input type="integer" style={{paddingRight:"158px", borderRadius:"5px"}} id="noOfPersons" name="noOfPersons" value={bookingFormData.noOfPersons} onChange={handleChange}></input><br></br>
                    {bookingFormErrors.noOfPersons && <span className="error">{bookingFormErrors.noOfPersons}</span>}<br></br>
                    <label>No Of Rooms</label><br></br>
                    <input type="integer" style={{paddingRight:"158px", borderRadius:"5px"}} id="noOfRooms" name="noOfRooms" value={bookingFormData.noOfRooms} onChange={handleChange}></input><br></br>
                    {bookingFormErrors.noOfRooms && <span className="error">{bookingFormErrors.noOfRooms}</span>}<br></br>
                    <label>Type Of Room</label><br></br>
                    <select style={{paddingRight:"168px", borderRadius:"5px"}} id="typeOfRoom" name="typeOfRoom" value={bookingFormData.typeOfRoom} onChange={handleChange}>
                        <option value="">-- Select Room Type --</option>
                        <option value="AC">AC</option>
                        <option value="Non-AC">Non-AC</option>
                    </select><br></br>
                    {bookingFormErrors.typeOfRoom && <span className="error">{bookingFormErrors.typeOfRoom}</span>}<br></br><br></br>
                    <button type="submit" style={{paddingLeft:"147px", paddingRight:"147px", borderRadius:"5px"}}>Book</button>
                </form>
            )}
        </div>
        </>
    )
}
export default BookingRoomComponent;