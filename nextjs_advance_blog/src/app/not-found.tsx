import Link from 'next/link'
 
export default function NotFound() {
  return (
    <div>
      <h2>Not Found</h2>
      <p>Could not find requested resource , Server is down for some time please try after sometimes</p>
      <Link href="/">Return Home</Link>
    </div>
  )
}