import { Img, User } from "@/models/image";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface PageProps {
    params: { username: string };
}

// export const metadata: Metadata = {
//     title: `${PageProps.params.username}, image gallery`,
// };

export default async function Page({ params: { username } }: PageProps) {
    const response = await fetch(`https://api.unsplash.com/users/${username}?client_id=${process.env.ACCESS_KEY}`);
    const user: User = await response.json();
    
    if (response.status === 404) {
        notFound();
    }
    return (
        <div>
            <h1>{user.username}</h1>
            <p>{user.first_name}</p>
            <p>{user.last_name}</p>
        </div>
    );
}












// import { Img, User } from "@/models/image";
// import Image from "next/image";
// import type { Metadata } from "next";
// import { notFound } from "next/navigation";

// interface PageProps {
//     params: { username: string };
// }

// export const metadata: Metadata = {
//     title: `${PageProps.params.username }, image gallery`,
// };

// export default async function Page({ params: { username } }: PageProps) {
//     const response = await fetch(`https://api.unsplash.com/users/${username}?client_id=${process.env.ACCESS_KEY}`);
//     const user: User = await response.json();

//     if (response.status === 404) {
//         notFound();
//     }
//     return (
//         <div>
//             <h1>{user.username}</h1>
//             <p>{user.first_name}</p>
//             <p>{user.last_name}</p>
//         </div>
//     );
// }













// import { Img, User } from "@/models/image"
// import Image from "next/image";
// import type { Metadata } from "next";
// import { notFound } from "next/navigation";


// interface PageProps{
//     params: {username : string},
// }

// export const metadata: Metadata = {
//     title: `${PageProps.params.username}, image gallery`,
// };



// export default async function Page({ params: { username } }: PageProps) {
//     const response = await fetch(`https://api.unsplash.com/users/${username}?client_id=${process.env.ACCESS_KEY}`)
//     const user: User = await response.json();

//     if(response.status === 404) notFound();
//     return(<div>
//         <h1>{user.username}</h1>
//         <p>{user.first_name}</p>
//         <p>{user.last_name}</p>
//     </div>)
// }