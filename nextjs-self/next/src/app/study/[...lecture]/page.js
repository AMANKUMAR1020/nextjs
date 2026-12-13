'use client'

export default function Lecture({params}) {
  console.log(params)
   
  return (
    <div>
      <h1>{params.lecture[0]}</h1>
      <h2>{params.lecture[1]}</h2>
      <h2>{params.lecture[2]}</h2>
      <h2>{params.lecture[3]}</h2>
    </div>
  );
}


