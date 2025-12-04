import { useContext, useState } from "react";
import validateField from "../Validations/Validations";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../ContextProvider/UserContextProviderComponent";

const initialLoginFormData = {
    userId: "",
    password: ""
}

function LoginComponent(){
    const navigate = useNavigate();
    const [loginFormData, setLoginFormData] = useState(initialLoginFormData);
    const [loginFormErrors, setLoginFormErrors] = useState(initialLoginFormData);
    const { setUserId } = useContext(UserContext);
    console.log(new Date());
    const handleChange = (event) => {
        const {name, value} = event.target;
        var fieldValue = value;
        setLoginFormData({ ...loginFormData, [name]: fieldValue});
        const error = validateField(name, value, loginFormData);
        setLoginFormErrors({ ...loginFormErrors, [name]: error});
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        const newLoginFormErrors = {};
        Object.keys(loginFormData).forEach((filedName) => {
            newLoginFormErrors[filedName] = validateField(filedName, loginFormData[filedName], loginFormData);
        })
        setLoginFormErrors(newLoginFormErrors);
        if(Object.values(newLoginFormErrors).some((error) => error)){
            return;
        }
        else {
            const userId = parseInt(loginFormData.userId, 10);
            axios.get(`http://localhost:8200/bonstay/registeruser/${userId}`).then((response) => {
                console.log(response.data);
                if(response.data.userId.toString().trim() === loginFormData.userId.toString().trim() && response.data.password.toString().trim() === loginFormData.password.toString().trim()){
                    setUserId(response.data.userId);
                    navigate("/home");
                }
            })
        }
        setLoginFormData(initialLoginFormData);
        setLoginFormErrors({});
    }

    return(
        <>
        <div>
            <form className="loginform" onSubmit={handleSubmit}>
                <h2 style={{paddingLeft:"70px"}}><i>BonStay with Us</i></h2>
                <label>UserId</label><br></br>
                <input type="integer" style={{borderRadius:"5px", paddingRight:"167px"}} id="userId" name="userId" value={loginFormData.userId} onChange={handleChange}></input><br></br>
                {loginFormErrors.userId && <span className="error">{loginFormErrors.userId}</span>}<br></br>
                <label>Password</label><br></br>
                <input type="password" style={{borderRadius:"5px", paddingRight:"167px"}} id="password" name="password" value={loginFormData.password} onChange={handleChange}></input><br></br>
                {loginFormErrors.password && <span className="error">{loginFormErrors.password}</span>}<br></br>
                <button type="submit" style={{borderRadius:"5px", paddingLeft:"150px", paddingRight:"150px"}}>Login</button><br></br><br></br>
                <a href="/register" style={{textDecoration:"none"}}><i>Sign Up</i></a><span> to create a new account</span>
            </form>
        </div>
        </>
    )
}
export default LoginComponent;