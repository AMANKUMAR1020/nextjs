"use client"
//if you want to use event in server comonent then use another child component

export default function DeleteUser(props){
    const userId = props.id;

    //console.log(userId);
    const deleteuser = async ()=>{
        let result = await fetch("http://localhost:3000/users/"+userId,{
            method:"delete"
        });
        result = await result.json();
        if(result.success){
            alert("true")
        }
    }
    return(<button onClick={deleteuser}>Delete</button>)
}