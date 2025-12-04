import { useState } from "react";
import validateField from "../Validations/Validations";
import { useLocation } from "react-router-dom";
import axios from "axios";
import BookingRoomSuccessComponent from "./BookingRoomSuccessComponent";

const initialRescheduleBookingFormData = {
    startDate: "",
    endDate: ""
}

function RescheduleBookingComponent(){
    const location = useLocation();
    const { bookingId } = location.state || {};
    const bookingIdInt = parseInt(bookingId, 10);
    const [rescheduleFormData, setRescheduleFormData] = useState(initialRescheduleBookingFormData);
    const [rescheduleFormErrors, setRescheduleFormErrors] = useState(initialRescheduleBookingFormData);
    const [rescheduleSuccess, setRescheduleSuccess] = useState(null);

    const handleChange = (event) => {
        const {name, value} = event.target;
        var fieldValue = value;
        setRescheduleFormData({ ...rescheduleFormData, [name] : fieldValue });
        const error = validateField(name, fieldValue, rescheduleFormData);
        setRescheduleFormErrors({ ...rescheduleFormErrors, [name] : error });
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        let newRescheduleBookingFormErrors = {};
        Object.keys(rescheduleFormData).forEach((fieldName) => {
            newRescheduleBookingFormErrors[fieldName] = validateField(fieldName, rescheduleFormData[fieldName], rescheduleFormData);
        })
        setRescheduleFormErrors(newRescheduleBookingFormErrors);
        if(Object.values(rescheduleFormErrors).some((error) => error)){
            return;
        }
        else {
            axios.put(`http://localhost:8200/bonstay/reschedule/${bookingIdInt}`, rescheduleFormData).then((response) => {
                console.log(response.data);
                setRescheduleSuccess(response.data);
                setRescheduleFormData(initialRescheduleBookingFormData);
                setRescheduleFormErrors({});
            })
        }
    }

    return(
        <>
        <div>
            {rescheduleSuccess ? (<BookingRoomSuccessComponent success={rescheduleSuccess}/>):(
                <form className="rescheduleform" onSubmit={handleSubmit}>
                    <h1 style={{paddingLeft:"10px"}}><i>Reschedule the Booking</i></h1>
                    <label>Start Date</label><br></br>
                    <input type="date" style={{paddingRight:"260px", borderRadius:"5px"}} id="startDate" name="startDate" value={rescheduleFormData.startDate} onChange={handleChange}></input><br></br><br></br>
                    {rescheduleFormErrors.startDate && <span className="error">{rescheduleFormErrors.startDate}</span>}
                    <label>End Date</label><br></br>
                    <input type="date" style={{paddingRight:"260px", borderRadius:"5px"}} id="endDate" name="endDate" value={rescheduleFormData.endDate} onChange={handleChange}></input><br></br><br></br>
                    <button type="submit" style={{paddingLeft:"152px", paddingRight:"150px", borderRadius:"5px"}}>Reschedule</button>
                </form>
            )}
        </div>
        </>
    )
}
export default RescheduleBookingComponent;