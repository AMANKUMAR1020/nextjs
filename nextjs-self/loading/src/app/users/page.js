// "user client"

// //import { notFound } from "next/navigation";

// async function UserList(){
//     let data = await fetch("https://dummyjson.com.users")
//     data = await data.json();
//     return data.users
// }

// export default async function Page(){
    
//     let item = await UserList();
//     console.log(item)
//     return(
//         <div>
//             {item ? item.map((i)=>(<h4 key={i.id}>{i.age}</h4>)) : notFound}
//         </div>
//     )
// }




"use client"

async function UserList() {
    let data = await fetch("https://dummyjson.com/users");
    data = await data.json();
    return data.users;
  }

export default async function Page() {
const item = await UserList();
//console.log(item);
return (
<div>
  {item !== 0 ? (
    item.map((i) => <h4 key={i.id}>{i.age}</h4>)
  ) : (
    <h4>No users found</h4>
  )}
</div>

);
}
  