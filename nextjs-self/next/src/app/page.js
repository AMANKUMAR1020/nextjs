/*
'use client'

import { useState } from 'react'
import styles from './page.module.css'

const User = (props) => {
  return (
    <>
      <article>Kalia is {props.name}</article>
    </>
  )
}

export default function Home() {

  const fruit=(item)=>{
    alert(item)
  }
//variable can't change state
  const [name,setName] = useState('Anu')
  return (
    <main className={styles.main}>
      <h1>Aman chouhan</h1>
      <button onClick={()=>alert("Hello next js")}>Click Me</button>
      <button onClick={()=>fruit("Apple")}>Fruit</button>
      <p>this is state, you name is {name}</p>
      <button onClick={()=>setName('Malai')}>Change Name</button>
      <User name="Aman"/>
      <User name="Karan"/>
    </main>
  )
}
*/

/*
When we we are using component, we are using React's component model, meaning each of these components can have its own state, props, and lifecycle. When we are using a function inside a component, this allows for local logic or event handling specific to the component. These functions can't have their own state or lifecycle events because they're not React components.


'use client'
import styles from './page.module.css'

export default function Home() {
  
  const User = (props) => {
    return (<article>Kalia is {props.name}</article>)
  }
  const User1 = (name) => {
    return (<article>Kalia 2 is {name}</article>)
  }

  return (
    <main className={styles.main}>
    {User1("Kumar")}
            <User name="Aman"/>
    </main>
  )
}
*/


/*
'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import styles from './page.module.css'

export default function Home() {
  const router = useRouter();
  const navigate = (name) => {
    router.push(name)
  }
  return (
    <main className={styles.main}>
    <Link href="/login">Go to Login </Link>
    <Link href="/about">Go to About </Link>
    <button onClick={()=>router.push('/login')}>Login</button>
    <button onClick={()=>navigate('/about')}>About</button>
    </main>
  )
}
*/





'use client'
import styles from './page.module.css'

export default function Home() {
  return (
    <main className={styles.main}>
    <div>main page</div>
    </main>
  )
}
