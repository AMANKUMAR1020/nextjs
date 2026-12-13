
export default async function Page(){

    await new Promise((resolve)=>setTimeout(resolve,1000))

   // throw new Error("Error ")
    return(<>
        <h1>Hello page</h1>
        <h4>hey there, this is hello page </h4>
    </>)
}