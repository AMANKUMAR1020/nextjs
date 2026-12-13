'use client'

export default function StudentListDetails({params}) {
    console.log(params)
    return(
    <div>
        <h1>Student List Details</h1>
        <h2>Name is {params.student}</h2>
    </div>
  )
}
