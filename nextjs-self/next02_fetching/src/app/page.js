// "use client"
// import Link from "next/link";

// export default function Home() {
//   return(
//     <main>
//       <h1>Fetch Data with API in Client Component</h1>
//       <Link href="./productlist">Go to product List<br/> </Link>
//       <Link href="./user">Go to user</Link>
//     </main>
//   )
// }



"use client"
import './style.css'
import Link from "next/link";

export default function Home() {
  return(
    <main>
      <h1>Fetch Data with API in Client Component</h1>
      <h2>style css h2</h2>
      <Link href="./productlist">Go to product List<br/> </Link>
      <Link href="./user">Go to user</Link>
    </main>
  )
}
