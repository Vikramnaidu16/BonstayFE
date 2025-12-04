import { useLocation } from "react-router-dom";

function ViewReviewsComponent(){
    const location = useLocation();
    const { reviews } = location.state || {};

    return(
        <>
        <div className="reviews">
            <h1 style={{textAlign:"center"}}><i>Customers' Reviews</i></h1>
            {reviews && reviews.length > 0 ? (
                reviews.map((review) => (
                    <p className="review">{review.review}</p>
                ))):(
                    <h1 style={{textAlign:"center", marginTop:"100px"}}><i>Sorry no reviews Listed</i></h1>
                )
            }
        </div>
        </>
    )
}
export default ViewReviewsComponent;