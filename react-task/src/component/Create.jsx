import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import "../component/create.css"
import { toast } from 'react-toastify'

const Create = () => {
  let [name,setName]=useState("")
  let [id,setId]=useState("")
  let [phone,setPhone]=useState("")
  let [email,setEmail]=useState("")
  let [website,setWebsite]=useState("")
  let [address,setAddress]=useState("")
  let [company,setCompany]=useState("")

  let nav=useNavigate()

  let updateData=(e)=>{
    e.preventDefault()

    let payload={
      name,
      id,
      phone,
      email,
      website,
      address,
      company
    }
    
    axios.post("http://localhost:8080/users",payload)
    .then(()=>{
      console.log("success");
      toast.success("Data Created")
      nav('/')

    })
    .catch(()=>{
      console.log("error");
      
    })
    
  }
  return (
      <div className="form-card1">
      <div className="form-card2">
        <form className="form" onSubmit={updateData}>
          <p className="form-heading">Create Data</p>

          <div className="form-field">
            <input
              required
              placeholder="Name"
              className="input-field"
              type="text"
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-field">
            <input
              required
              placeholder="Id"
              className="input-field"
              type="number"
              onChange={(e) => setId(e.target.value)}
            />
          </div>

          <div className="form-field">
            <input
              required
              placeholder="Phone"
              className="input-field"
              type="tel"
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div className="form-field">
            <input
              required
              placeholder="Email"
              className="input-field"
              type="email"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-field">
            <input
              required
              placeholder="Website"
              className="input-field"
              type="text"
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div className="form-field">
            <input
              required
              placeholder="Address"
              className="input-field"
              type="text"
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          <div className="form-field">
            <input
              required
              placeholder="Company"
              className="input-field"
              type="text"
              onChange={(e) => setCompany(e.target.value)}
            />
          </div>

          <button className="sendMessage-btn">Submit</button>
        </form>
      </div>
    </div>
  )
}

export default Create