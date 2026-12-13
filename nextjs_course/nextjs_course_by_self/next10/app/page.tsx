import { revalidatePath } from "next/cache";
import Post from "./components/Post";

export const revalidate = 10// or 8600

export default function Home() {
  return (
    <main className="px-6 mx-auto">
      <p className="mt-12 mb-12 text-3xl text-center dark:text-white">
        Hello and Welcome 👋&nbsp;
        <span className="whitespace-nowrap">
          I&apos;m <span className="font-bold">Aman</span>.
        </span>
      </p>
      <Post/>
    </main>
  )
}



// import Posts from "./components/Posts"

// export default function Home() {
//   return (
//     <main className="px-6 mx-auto">
//       <p className="mt-12 mb-12 text-3xl text-center dark:text-white">
//         Hello and Welcome 👋&nbsp;
//         <span className="whitespace-nowrap">
//           I&apos;m <span className="font-bold">Dave</span>.
//         </span>
//       </p>
//       <Posts />
//     </main>
//   )
// }
