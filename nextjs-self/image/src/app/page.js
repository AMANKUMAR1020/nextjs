// import Image from 'next/image';
// //import Profile from '../../public/vercel.svg';
// import Profile from '../../public/photo.png';

// export default function Home() {
//   //const image = "https://www.wikipedia.org/portal/wikipedia.org/assets/img/Wikipedia-logo-v2.png"//add this domain to nextConfig={}
//   const image = "https://en.wikipedia.org/wiki/File:Youtube_founders.jpg";
//   return (
//     <main style={{ backgroundColor: "black" }}>
//       <h1>This is image optimization</h1>
//       <Image
//         src={Profile}
//         alt="Picture of the author"
//         width={20}
//         height={20}
//       />
//       <Image
//         src={Profile}
//         alt="Picture of the author"
//         width={80}
//         height={80}
//       />
      
//       <Image
//         src={Profile}
//         alt="Picture of the author"
//         width={500}
//         height={500}
//       />
      
//       <Image
//         src={Profile}
//         alt="Picture of the author"
//         width={500}
//         height={500}
//       />
//     </main>
//   );
// }









//25
// export default function Home() {
//   return (
//     <main style={{ backgroundColor: "black" }}>
//       <h1>Font Optemization in Next</h1>
//       <h1 style={{fontFamily:'Roboto', fontWeight:100}}>Font with Link Tag in Next</h1>
//     </main>
//   );
// }





// //25
//   {/* <head>
//       <link rel="preconnect" href="https://fonts.googleapis.com"/>
//       <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
//       <link href="https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100;0,400;1,400&display=swap" rel="stylesheet"/>
//   </head> 
// this is remove by importing {Roboto} from "next/font/google" */}

// import {Roboto} from "next/font/google"
// const roboto=Roboto({
//   weight:'100',
//   subsets:['latin'],
//   display:"swap"
// })

// export default function Home() {
//   return (
//     <main style={{ backgroundColor: "black" }}>
//       <h1>Font Optemization in Next</h1>
//       <h1 className={roboto.className}>Font with Link Tag in Next</h1>
//     </main>
//   );
// }









//26

import Link from "next/link"
//import Userdetails from "./user/userdetails";
import {Roboto} from "next/font/google"
const roboto=Roboto({
  weight:'100',
  subsets:['latin'],
  display:"swap"
})

export default function Home() {
  return (
    <main style={{ backgroundColor: "black" }}>
      <h1>Font Optemization in Next</h1>
      <h1 className={roboto.className}>Font with Link Tag in Next</h1>
      {/* <Userdetails/> */}
      <Link href="./user/userdetails">Go to hell</Link>
    </main>
  );
}