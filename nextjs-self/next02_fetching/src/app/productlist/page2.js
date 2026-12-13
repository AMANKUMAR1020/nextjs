// "use client"

// import { useEffect, useState } from "react";

// async function getData() {
//   const res = await fetch("https://dummyjson.com/products");
//   if (!res.ok) {
//     throw new Error("Failed to fetch data");
//   }
//   return res.json();
// }

// export default function Page() {
//   const [data, setData] = useState([]);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const result = await getData();
//         setData(result);
//       } catch (error) {
//         console.log(error);
//       }
//     };

//     fetchData();
//   }, []);

//   return <main>{data ? JSON.stringify(data) : "Loading..."}</main>;
// }





// import { useState, useEffect } from "react";

// async function productlist() {
//     let response = await fetch("https://dummyjson.com/products");
//     let data = await response.json();
//     return data.products;
//   }
  
//   export default function Page() {
//     const [product, setProduct] = useState([]);
  
//     useEffect(() => {
//       const fetchData = async () => {
//         try {
//           let productList = await productlist();
//           setProduct(productList);
//         } catch (error) {
//           console.log(error);
//         }
//       };
  
//       fetchData();
//     }, []);
  
//     return (
//       <>
//         <h1>Product List</h1>
//         {product.map((item) => (
//           <h3 key={item.id}>Name: {item.title}</h3>
//         ))}
//       </>
//     );
//   }
  

// "use client"

// import { useEffect, useState } from 'react';

// const ExamplePage = () => {
//   const [data, setData] = useState(null);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await fetch('https://dummyjson.com/products');
//         const data = await response.json();
//        console.log(data)
//         setData(data);
//       } catch (error) {
//         console.error('Error fetching data:', error);
//       }
//     };

//     fetchData();
//   }, []);

//   return (
//     <div>
//       {
//       data ? (
//         <pre>{JSON.stringify(data, null, 2)}</pre>
//       ) : (
//         <p>Loading data...</p>
//       )     
//       }
//     </div>
//   );
// };

// export default ExamplePage;




async function productlist(){
    let data = await fetch("https://dummyjson.com/products");
    data = await data.json();
    return data.products
}

export default async function Page(){

    let products = await productlist();
   // console.log(product);
    return(<>
    <h1>Product List</h1>
    {
        products.map((item) => (
        <div>
           <h3 key={item.id}>Name: {item.title}</h3>
           {/* <button onClick={alert("you Clicked")}>Check Price</button> it give error due its should be client*/}
        </div>
        ))
    }
    </>)
}