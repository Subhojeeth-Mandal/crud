import axios from "axios";
import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"

const EditUser = () => {
    let {id}=useParams();// useparams is used to get the data from url params means parameters
    let [details, setdetails]=useState({name:"",username:"",email:""})
    let navigate=useNavigate();
    useEffect(()=>{
        axios.get(`http://localhost:8100/Users/${id}`).then(response=>setdetails(response.data))
        .catch(err=>console.log(err));
    },[])
    let changeDetails = (e)=>{
        setdetails({...details,[e.target.name]:e.target.value})
    }
    let updateDetails = (e) => {
        e.preventDefault();
        axios.put(`http://localhost:8100/Users/${id}`,details).then(()=>navigate("/")).catch(err=>console.log(err));
    }
    // console.log(details)
    return (
        <div className="edit-user-page">
  <form className="edit-user-form" onSubmit={updateDetails}>
    <h1>Welcome to Edit User Page</h1>

    <input
      type="text"
      placeholder="Enter Your Name"
      name="name"
      value={details.name}
      onChange={changeDetails}
      required
    />

    <input
      type="text"
      placeholder="Enter Your Username"
      name="username"
      value={details.username}
      onChange={changeDetails}
      required
    />

    <input
      type="email"
      placeholder="Enter Your Email Address"
      name="email"
      value={details.email}
      onChange={changeDetails}
      required
    />

    <button>Edit User</button>
  </form>
</div>

    )
}
export default EditUser