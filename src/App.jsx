import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import GetUsers from "./Pages/GetUsers"
import ErrorPage from "./Pages/ErrorPage"
import AddUsers from "./Pages/AddUsers"
import EditUser from "./Pages/EditUser"
import Pagination from "./Pagination"
import Weather from "./Weather"

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<GetUsers/>}/>
          <Route path="/add" element={<AddUsers/>}/>
          <Route path="/edit/:id" element={<EditUser/>}/>
          <Route path="*" element={<Navigate to="/pagenotfound"/>}/>
          <Route path="/pagenotfound" element={<ErrorPage/>}/>
        </Routes>
      </BrowserRouter> 
      <Pagination/>
      <Weather/>
    </>
  )
}

export default App
