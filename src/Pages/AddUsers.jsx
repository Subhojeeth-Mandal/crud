import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddUsers = () => {
    let [values,setValues]=useState({});
    let updateValues = (e) => {
        const { name, value } = e.target;
        setValues(prev => ({ ...prev, [name]: value }));
    };
    let navigate=useNavigate()
    console.log(values);
    
    function sendUserData(e){
        e.preventDefault(); //PreventDefault is used to prevent the page fromm loading when form gets submitted
        axios.post("http://localhost:8100/Users",values)
        .then(()=>navigate("/")).catch(err=>(console.log(err)));
    }
    return (
        <div className="add-user-page">
    <form className="add-user-form" onSubmit={sendUserData}>
        <h1>Welcome to Add User Page</h1>

        <input
            type="text"
            placeholder="Enter Your Name"
            name="name"
            onChange={updateValues}
            required
        />

        <input
            type="text"
            placeholder="Enter Your Username"
            name="username"
            onChange={updateValues}
            required
        />

        <input
            type="email"
            placeholder="Enter Your Email Address"
            name="email"
            onChange={updateValues}
            required
        />

        <button>Add User</button>
    </form>
</div>

    )
}
export default AddUsers;