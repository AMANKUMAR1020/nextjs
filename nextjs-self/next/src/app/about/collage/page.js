'use client'
import { useRouter } from 'next/navigation'

export default function Collage() {
const router = useRouter();

const navigate = (goto)=>{
  router.push(goto)
}
return (
    <main>
    <h1>Collage</h1>
    <button onClick={()=>navigate('/about/student')}>go student</button>
    </main>
  )
}
