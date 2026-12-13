"use client"
import Script from "next/script";

export default function Userdetails(){
    return (<>
    <div>
        <Script 
        src="/location.js"
        onLoad={()=>('file loaded')}/>
    </div>
    <h1>Get User getLocation</h1>
    </>)
}