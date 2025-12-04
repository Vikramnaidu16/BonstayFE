import { useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { UserContext } from "../ContextProvider/UserContextProviderComponent";
import axios from "axios";

function HotelsListComponent () {
    const location = useLocation();
    const { hotelsList } = location.state || {};
    const navigate = useNavigate();
    const { userId } = useContext(UserContext);

    const handleBook = (hotelId,hotelName) => {
        navigate("/bookRoom", { state: { userId, hotelId, hotelName }});
    }

    const handleAddReview = (hotelId) => {
        navigate("/addreview", {state : { hotelId }});
    }

    const handleViewReview = (hotelId) => {
        const hotelIdInt = parseInt(hotelId, 10);
        axios.get(`http://localhost:8200/bonstay/reviews/${hotelIdInt}`).then((response) => {
            console.log(response.data);
            navigate("/viewreviews", {state : { reviews: response.data }});
        })
    }

    return(
        <>
        {hotelsList ? (
            hotelsList.map((hotel) => (
                <div className="hotelslist">
                    <span style={{fontSize:"20px"}}><i>{hotel.hotelName}</i></span><button style={{marginLeft:"500px"}} onClick={() => handleBook(hotel.hotelId,hotel.hotelName)}>Book A Room</button><br></br>
                    <span>City : {hotel.city}</span><br></br>
                    <span>Amenities : {hotel.amenities}</span><button style={{marginLeft:"100px", paddingLeft:"11px", paddingRight:"8px"}} onClick={() => handleAddReview(hotel.hotelId)}>Add Review</button><br></br>
                    <span>Address : {hotel.address}</span><br></br>
                    <span>Contact No : {hotel.phoneNo}</span><button style={{marginLeft:"500px"}} onClick={() => handleViewReview(hotel.hotelId)}>View Review</button>
                </div>
            ))):(
                <h1>No Hotels are Listed</h1>
            )
        }
        </>
    )
}
export default HotelsListComponent;