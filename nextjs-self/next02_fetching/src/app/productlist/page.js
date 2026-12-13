import Product from "./product";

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
           <Product price={item.price}/>
        </div>
        ))
    }
    </>)
}