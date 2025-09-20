import React, { useEffect, useState } from 'react'
import "../component/home.css"
import svg from "../assets/react.svg"
import { FaPhoneVolume } from "react-icons/fa6";
import { IoMdMailUnread } from "react-icons/io";
import { FaHome } from "react-icons/fa";
import { BsBrowserChrome } from "react-icons/bs";
import { PiBuildingOffice } from "react-icons/pi";
import {Link} from "react-router-dom"
import axios from "axios"
import { toast } from 'react-toastify';

const Home = () => {
  let[state,setState]=useState([])

  useEffect(()=>{
    let fun=async ()=>{
       let result=await axios.get("http://localhost:8080/users")
       console.log(result);
       let {data}=result
       console.log(data);
       setState(data)
       console.log(state);
       
    }
    fun()
  },[])


     let deleteData=(x)=>{
      console.log(x);
      
       axios.delete(`http://localhost:8080/users/${x}`)
       .then(()=>{
        console.log("suc");
        toast.info("Deleted")
        window.location.reload()
        
       })
       .catch(()=>{
        console.log("error");
          
       })
     }
    
  return (
   <>
    
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <Link to="/create">
          <button
            className="btn btn-primary"
            style={{
              width: "290px",
              height: "80px",
              marginBottom: "15px",
              borderRadius: "30px",
            }}
          >
            Create
          </button>
        </Link>
      </div>

       <div>
   

  <div className="container1">
    {state.map((val) => (
      <div className="card" key={val.id}>
        
        <img
          src={`https://api.dicebear.com/9.x/lorelei/svg?seed=${val.name}`}
          alt={val.name}
        />

        <div className="container">
          <h2>{val.name}</h2>
          <h2>Id: {val.id}</h2>
          <h4>
            <IoMdMailUnread className="icon" /> Gmail: {val.email}
          </h4>
          <h4>
            <FaPhoneVolume className="icon" /> Phone No: {val.phone}
          </h4>
          <h4>
            <BsBrowserChrome className="icon" /> Website: {val.website}
          </h4>

          <h4>
            <FaHome className="icon" /> Address: {val.address}
          </h4>

         <h4>
            <PiBuildingOffice  className="icon" /> Company: {val.company}
          </h4>  

        </div>        

        <div className="con1">
          <Link to={`/edit/${val.id}`}>
            <button className="btn btn-secondary">Edit</button>
          </Link>
          <button
            className="btn btn-danger"
            onClick={() => deleteData(val.id)}
          >
            Delete
          </button>
        </div>
      </div>
    ))}
  </div>
</div>
   </>
    
  

  )
}

export default Home