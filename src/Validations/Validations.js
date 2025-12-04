const validateField = (fieldname, value, formData) => {
    var startDate;
    switch(fieldname) {
        case "name":
            if(!value){
                return "Name is required";
            }
            if(value.length < 3){
                return "Name should have atleast 3 charecters";
            }
            return "";

        case "address":
            if(!value){
                return "address is required";
            }
            return "";

        case "phoneNo":
            if(!value){
                return "phoneNo is required";
            }
            if(!/[0-9]+/.test(value)){
                return "please enter correct phoneNo";
            }
            if(value.length < 10 || value.length > 10){
                return "phoneNo should have 10 digits only";
            }
            return "";

        case "emailId":
            if(!value){
                return "email Id is required";
            }
            if(!/([a-zA-Z0-9]+@gmail.com)/.test(value)){
                return "please enter correct email id";
            }
            return "";

        case "password":
            if(!value){
                return "password is required";
            }
            if(value.length < 7 || value.length > 13){
                return "password length should be 8 to 12 characters";
            }
            return "";

        case "userId":
            if(!value){
                return "UserId is required";
            }
            return "";

        case "startDate":
            if(!value){
                return "Start Date is required";
            } 
            const today = new Date();
            startDate = new Date(value);
            today.setHours(0,0,0,0);
            if(startDate <= today){
                return "Start date should be equal or greater than today's date"
            }
            return "";

        case "endDate":
            if(!value){
                return "End Date is required";
            }
            if(new Date(value) <= startDate){
                return " End date should be equal to or greater than start date"
            }
            return "";

        case "noOfPersons":
            if(!value){
                return "Please enter No of persons"
            }
            // if(parseInt(value) > 0 || parseInt(value) <= 5){
            //     return "No of persons should be between 0 to 5";
            // }
            return "";

        case "noOfRooms":
            if(!value){
                return "Please enter no of rooms";
            }
            // if(!(value.length > 0 || value.length <= 3)){
            //     return "No of rooms should be between 0 to 3";
            // }
            return "";

        case "typeOfRoom":
            if(!value){
                return "Please select the type of room"
            }
            return "";

        case "review":
            if(!value){
                return "Please provide your review";
            }
            return "";

        default:
            return "";
    }
}
export default validateField;