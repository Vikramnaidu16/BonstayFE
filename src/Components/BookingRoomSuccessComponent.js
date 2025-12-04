import { useNavigate } from "react-router-dom"

function BookingRoomSuccessComponent({ success }){
    const navigate = useNavigate();

    const handleClick = () => {
        navigate("/bookings");
    }

    return(
        <>
        <div className="success">
            <h1>{success}</h1>
            <button onClick={handleClick}>Bookings</button>
        </div>
        </>
    )
}
export default BookingRoomSuccessComponent;