// import Link from "next/link";
// import "../items/style.css";

// async function getUser(){
//     let data = await fetch("http://localhost:3000/users");
//     data = await data.json();
//     return data
// }

// export default async function Page(){
//     const user = await getUser()
//     //console.log(user)
    
//     return(<div>
//         <h1>User datails</h1>
//         {
//             user.map((u)=>(
//                 <div className="link">
//                    <span> <Link href={`items/${u.id}`}> {u.id} </Link></span>
//                     <span><Link href={`items/${u.id}/update`}>edit</Link></span>
//                 </div>
//             ))
//         }

//     </div>)
// }





//'use client'

import Link from "next/link";
import "../items/style.css";
import DeleteUser from "@/util/DeleteUser";

async function getUser(){
    let data = await fetch("http://localhost:3000/users");
    data = await data.json();
    return data
}

export default async function Page(){
    const user = await getUser()
    //console.log(user)
    
    return(<div>
        <h1>User datails</h1>
        {
            user.map((u)=>(
                <div className="link">
                   <span> <Link href={`items/${u.id}`}> {u.id} </Link></span>
                    <span><Link href={`items/${u.id}/update`}>edit</Link></span>
                    <DeleteUser id={u.id}/>
                </div>
            ))
        }

    </div>)
}