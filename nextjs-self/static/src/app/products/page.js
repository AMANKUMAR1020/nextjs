import { redirect } from "next/navigation"

export default function Products(){

    redirect("/")
    
    return(<div>
        <h1>This is Products</h1>
        
    </div>)
}