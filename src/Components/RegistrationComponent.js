import { useState } from "react";
import validateField from "../Validations/Validations";
import axios from "axios";
import RegistrationSuccessComponent from "./RegistrationSuccessComponent";

const initialFormData = {
    name: "",
    address: "",
    phoneNo: "",
    emailId: "",
    password: ""
}
function RegistrationComponent(){
    const [formData, setFormData] = useState(initialFormData);
    const [formErrors, setFormErrors] = useState(initialFormData);
    const [registrationSuccess, setRegistrationSuccess] = useState("");

    const handleChange = (event) => {
        const { name, value } = event.target;
        var fieldValue = value;
        setFormData({ ...formData, [name]: fieldValue })
        const error = validateField(name, fieldValue, formData);
        setFormErrors({ ...formErrors, [name]: error });
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        console.log(formData);
        const newFormErrors = {};
        Object.keys(formData).forEach((fieldName) => {
            newFormErrors[fieldName] = validateField(fieldName, formData[fieldName], formData);
        })
        setFormErrors(newFormErrors);
        if(Object.values(newFormErrors).some((error) => error)){
            return;
        }
        axios.post("http://localhost:8200/bonstay/registeruser", formData).then((response) => {
            setRegistrationSuccess(response.data);
            setFormData(initialFormData);
            setFormErrors({});
        })
        console.log(registrationSuccess);
    }

    return(
        <>
        <div>
            {registrationSuccess ? (<RegistrationSuccessComponent registrationSuccess={registrationSuccess}/>):(
                <form className="registrationform" onSubmit={handleSubmit}>
                    <label>Name</label><br></br>
                    <input type="text" style={{paddingRight:"100px", borderRadius:"5px"}} id="name" name="name" value={formData.name} onChange={handleChange}></input><br></br>
                    {formErrors.name && <span className="error">{formErrors.name}</span>}<br></br>
                    <label>Address</label><br></br>
                    <input type="text" style={{paddingRight:"100px", borderRadius:"5px"}} id="address" name="address" value={formData.address} onChange={handleChange}></input><br></br>
                    {formErrors.address && <span className="error">{formErrors.address}</span>}<br></br>
                    <label>Phone No</label><br></br>
                    <input type="integer" style={{paddingRight:"100px", borderRadius:"5px"}} id="phoneNo" name="phoneNo" value={formData.phoneNo} onChange={handleChange}></input><br></br>
                    {formErrors.phoneNo && <span className="error">{formErrors.phoneNo}</span>}<br></br>
                    <label>Email Id</label><br></br>
                    <input type="email" style={{paddingRight:"100px", borderRadius:"5px"}} id="emailId" name="emailId" value={formData.emailId} onChange={handleChange}></input><br></br>
                    {formErrors.emailId && <span className="error">{formErrors.emailId}</span>}<br></br>
                    <label>Password</label><br></br>
                    <input type="password" style={{paddingRight:"100px", borderRadius:"5px"}} id="password" name="password" value={formData.password} onChange={handleChange}></input><br></br>
                    {formErrors.password && <span className="error">{formErrors.password}</span>}<br></br>
                    <button type="submit" style={{paddingLeft:"110px", paddingRight:"106px", borderRadius:"5px"}}>Register</button><br></br><br></br><br></br>
                    <a href="/login" style={{textDecoration:"none"}}><i>Login</i></a><span>  with your existing account.</span>
                </form>
            )}
        </div>
        </>
    )
}
export default RegistrationComponent;