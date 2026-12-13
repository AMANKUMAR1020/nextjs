"use client"

import { useState } from "react"
import './style.css'
export default function Page(){
    const [name,setName] = useState("")
    const [age,setAge] = useState("")
    const [email,setEmail] = useState("")
    const addUser = async()=>{
        let response = await fetch("http://localhost:3000/users",{
            method:"post",
            body:JSON.stringify({name,age,email})
        })
        response = await response.json();
        console.log(response)
    }
    return(
        <div className="box">
            <h1>Post User</h1>

            <input value={name} placeholder="name" onChange={(e)=>{setName(e.target.value)}} className="input"/>
            <input value={age} placeholder="age" onChange={(e)=>{setAge(e.target.value)}} className="input"/>
            <input value={email} placeholder="class"onChange={(e)=>{setEmail(e.target.value)}} className="input"/>
            <button onClick={addUser} className="input" >Submit</button>

        </div>
    )
}