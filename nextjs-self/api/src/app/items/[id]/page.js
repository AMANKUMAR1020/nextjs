//L41
// "use client"

// async function getUser(id){
//     let data = await fetch(`http://localhost:3000/users/${id}`);
//     data = await data.json();
//     return data
// }

// export default async function Page({params}){
//   //  console.log(params)
//     const user = await getUser(params.id)
//   //  console.log(user)
    
//     return(<div>
//         <h1>User</h1>
//         <h2>id: {user.id}</h2>
//         <h2>name: {user.name}</h2>
//         <h2>age: {user.age}</h2>
//         <h2>email: {user.email}</h2>
//     </div>)
// }




"use client"

async function getUser(id){
    let data = await fetch(`http://localhost:3000/users/${id}`);
    data = await data.json();
    return data
}

export default async function Page({params}){
  //  console.log(params)
    const user = await getUser(params.id)
  //  console.log(user)
    
    return(<div>
        <h1>User</h1>
        <h2>id: {user.id}</h2>
        <h2>name: {user.name}</h2>
        <h2>age: {user.age}</h2>
        <h2>email: {user.email}</h2>
    </div>)
}