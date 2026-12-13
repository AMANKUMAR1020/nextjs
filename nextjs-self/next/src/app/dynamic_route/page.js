'use client'

import Link from "next/link";

const studentList = ['Gray', 'Dave', 'Sam', 'Sandy'];

export default function StudentList() {
  return (
    <div>
      <h1>Student List</h1>
      <ul>
        {studentList.map((name, index) => (
          <li key={index}>
            <Link href={`/dynamic_route/${name}`}>
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}