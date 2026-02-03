import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const GetUsers = () => {
    let [users, setUsers]= useState([])
    let base_Url="http://localhost:8100/Users";
    let api =()=>{ 
        axios.get(base_Url)
        .then(response=>{
            setUsers(response.data)
        }).catch(err=>console.log(err))}
    useEffect(()=>{
        api()
    },[])
    // let navigate = useNavigate();

    let deletes=(id)=>{
        // console.log(id)
        axios.delete(`${base_Url}/${id}`).then(()=>api())
        // .then(()=>{
        //     axios.get("http://localhost:8100/Users").then(response=>setUsers(response.data))
        // }).catch(err=>console.log(err))         =>     it basically helps in setting the updated data on the page
        // .then(()=>setUsers(prevUsers=>prevUsers.filter(user =>user.id!==id)))
        // .catch(err=>console.log(err))
    }
    // console.log(users)
  return (
    <div className="users-container">

  <div className="header">
    <h2>User Profiles</h2>
    <Link to="/add">
      <button className="add-btn">+ Add User</button>
    </Link>
  </div>

  <div className="card-grid">
    {users.map(user => (
      <div className="user-card" key={user.id}>

        <div className="profile-circle">
          {user.name.charAt(0)}
        </div>

        <h3>{user.name}</h3>
        <p className="username">@{user.username}</p>
        <p className="email">{user.email}</p>

        <div className="card-actions">
          <Link to={`/edit/${user.id}`}>
            <button className="edit-btn">Edit</button>
          </Link>

          <button 
            className="delete-btn"
            onClick={() => deletes(user.id)}
          >
            Delete
          </button>
        </div>

      </div>
    ))}
  </div>

</div>
  )
};
export default GetUsers;