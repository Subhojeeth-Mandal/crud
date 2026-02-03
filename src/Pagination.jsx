import { useEffect, useState } from "react";

const Pagination = () => {
    let recordsPerPage=10;
    let [users, setUsers]=useState([])
    let [currentPage, setCurrentPage]=useState(1)
    let totalPages=Math.ceil(users.length/recordsPerPage);
    useEffect(()=>{
        try{
            fetch("https://jsonplaceholder.typicode.com/comments").then(res=>res.json()).then(data=>setUsers(data))
        }
        catch{(err=>console.log(err))}
    },[])
    let getCurrentRecords = () => {
        let firstIndex=(currentPage-1)*recordsPerPage;
        let lastIndex= firstIndex+recordsPerPage;
        return users.slice(firstIndex,lastIndex)
    }
    console.log(users)
    return (<>
        <div className="pagination-container">
            <table border={1}>
                <thead>
                    <tr>
                        <th>id</th>
                        <th>name</th>
                        <th>email</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        getCurrentRecords().map(user=><tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                        </tr>)
                    }
                </tbody>
            </table>
        </div>
        <div className="pagination-controls">
            <button onClick={()=>setCurrentPage(currentPage-1)} disabled={currentPage==1}>Previous</button>
            <span>{currentPage } of {totalPages}</span>
            <button onClick={()=>setCurrentPage(currentPage+1)} disabled={currentPage==totalPages}>Next</button>
        </div>
    </>)
}
export default Pagination;