"use client"

interface ErrorPageProps{
    error:Error,
    reset: ()=>void,
}

export default function Error({error,reset}: ErrorPageProps){
    return(<>
    <h1>404 Error </h1>
    <h1>Sorry , an error occur</h1>
    <button onClick={() => reset()}>Try Again</button>
    </>)
}