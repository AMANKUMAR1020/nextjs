"use client"
import {useState,useEffect} from "react"
import "../../../adduser/style.css"

export default function Page({params}){

    let id = params.id

    const [name,setName] = useState("");
    const [age,setAge] = useState("");
    const [email,setEmail] = useState("");

    useEffect(()=>{
        getUserDetails()   
    },[])

    const getUserDetails = async () => {
        let data = await fetch(`http://localhost:3000/users/${id}`);
        data = await data.json();
        setName(data.name)
        setAge(data.age)
        setEmail(data.email)
    }

    const updateUser = async () => {
        let data = await fetch("http://localhost:3000/users/"+id,{
            method:"PUT",
            body:JSON.stringify({name,age,email})
        })
        result = await data.json();
        console.log(result)
    }

    return(
        <div className="box">
            <input value={name} placeholder="name" onChange={(e)=>{setName(e.target.value)}} className="input"/>
            <input value={age} placeholder="age" onChange={(e)=>{setAge(e.target.value)}} className="input"/>
            <input value={email} placeholder="class"onChange={(e)=>{setEmail(e.target.value)}} className="input"/>
            <button onClick={updateUser} className="input" >update</button>

        </div>
    )
}