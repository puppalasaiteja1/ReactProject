import axios from 'axios'
import React, { useEffect } from 'react'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import "../component/edit.css"
import {toast } from 'react-toastify';
const Edit = () => {
  let [name,setName]=useState("")
  let [id,setId]=useState("")
  let [phone,setPhone]=useState("")
  let [email,setEmail]=useState("")
  let [website,setWebsite]=useState("")
  let [address,setAddress]=useState("")
  let [company,setCompany]=useState("")

  let {userid}=useParams()
  console.log(userid);
  
  let navigate=useNavigate()

  useEffect(()=>{
      axios.get(`http://localhost:8080/users/${userid}`)
      .then((x)=>{
        setName(x.data.name)
        setId(x.data.id)
        setPhone(x.data.phone)
        setEmail(x.data.email)
        setWebsite(x.data.website)
        setAddress(x.data.address)
        setCompany(x.data.company)
      })
  },[])
  
  let editData=(a)=>{
    a.preventDefault()
    let payload={
            name,
            id,
            phone,
            email,
            website,
            address,
            company
        }

        console.log(payload);
        
        axios.put(`http://localhost:8080/users/${userid}`,payload)
        .then(()=>{
          console.log("suc");
          toast.info("Data Edited Successfully");
          navigate('/')
          
        })
        .catch(()=>{
          console.log("error");
          
        })
  }
  
  return (
    <div className="login-box">
  <form>
    <div className="user-box">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <label>Name</label>
    </div>

    <div className="user-box">
      <input
        type="number"
        value={id}
        onChange={(e) => setId(e.target.value)}
        required
      />
      <label>Id</label>
    </div>

    <div className="user-box">
      <input
        type="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        required
      />
      <label>Phone</label>
    </div>

    <div className="user-box">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <label>Email</label>
    </div>

    <div className="user-box">
      <input
        type="text"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        required
      />
      <label>Website</label>
    </div>
     
     <div className="user-box">
      <input
        type="text"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        required
      />
      <label>Address</label>
    </div>

    <div className="user-box">
      <input
        type="text"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        required
      />
      <label>Company</label>
    </div>

    <center>
      <a href="#" onClick={editData}>
        SUBMIT
        <span></span>
      </a>
    </center>
  </form>
</div>

  )
}

export default Edit