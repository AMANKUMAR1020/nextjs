
export default function Page() {
  return (
    <div>
      <h1>User Page</h1>
    </div>
  )
}
export function generateMetadata(){
    return{
        title:"User page Title",
        description:"user page description"
    }
}//do not use <title></title> tag, because it create multiple title tag which is bad for SCO 