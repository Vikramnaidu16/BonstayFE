import { useNavigate } from "react-router-dom";

function RegistrationSuccessComponent({registrationSuccess}) {
    const navigate = useNavigate();

    const handleClick = () =>{
        navigate("/login");
    }
    
    return(
        <>
        <div className="success">
            <h1>{registrationSuccess}</h1>
            <button onClick={handleClick}>Login</button>
        </div>
        </>
    )
}
export default RegistrationSuccessComponent;