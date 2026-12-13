
import Link from "next/link";
import getUsers from "../../../services/getUsers"

export default async function page(){
    const getUserList = getUsers();
    const users = await getUserList;
    //console.log(users)

    return(<>
    <h1>User</h1>
    {
        users.map((user)=>(<h2>
            <Link href={`/users/${user.id}`}>{user.name}</Link>
        </h2>))
    }
    </>)
}