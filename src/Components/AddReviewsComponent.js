import { useState } from "react";
import validateField from "../Validations/Validations";
import axios from "axios";
import { useLocation } from "react-router-dom";

const initialReviewData = {
    review: ""
}

function AddReviewsComponent() {
    const location = useLocation();
    const { hotelId } = location.state || {};
    const [addReviewData, setAddReviewData] = useState(initialReviewData);
    const [addReviewErrors, setAddReviewErrors] = useState(initialReviewData);
    const [success, setSuccess] = useState("");

    const handleChange = (event) => {
        const { name, value } = event.target;
        var fieldValue = value;
        setAddReviewData({ ...addReviewData, [name] : fieldValue });
        const error = validateField(name, value, addReviewData);
        setAddReviewErrors({ ...addReviewErrors, [name] : error });
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        const newAddReviewErrors = {};
        Object.keys(addReviewData).forEach((fieldName) => {
            newAddReviewErrors[fieldName] = validateField(fieldName, addReviewData[fieldName], addReviewData);
        })
        setAddReviewErrors(newAddReviewErrors);
        if(Object.values(newAddReviewErrors).some((error) => error)){
            return;
        }
        axios.post("http://localhost:8200/bonstay/addreview", { ...addReviewData, hotelId}).then((response) => {
            console.log(response.data);
            setSuccess(response.data);
            setAddReviewData(initialReviewData);
            setAddReviewErrors({});
        })
    }

    return(
        <>
        <div>
            {!success ? (
                <form className="addreviewsform" onSubmit={handleSubmit}>
                    <h1 style={{paddingLeft:"25px"}}><i>Your Reviews Means a Lot for Us</i></h1>
                    <label>Add your Review</label><br></br>
                    <textarea rows="5" cols="70" style={{marginTop:"10px", borderRadius:"10px"}} id="review" name="review" value={addReviewData.review} onChange={handleChange}></textarea><br></br>
                    {addReviewErrors.review && <span className="error">{addReviewErrors.review}</span>}
                    <button type="submit" style={{marginLeft:"449px", marginTop:"10px", borderRadius:"5px"}}>Add Review</button>
                </form>
            ):(
                <h1 style={{textAlign:"center", marginTop:"100px"}}><i>{success}</i></h1>
            )
        }
        </div>
        </>
    )
}
export default AddReviewsComponent;