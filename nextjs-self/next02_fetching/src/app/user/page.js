// "use client"

// import { useState,useEffect } from 'react';

// export default function Page() {
//   const [colorName, setColorName] = useState("#000000");
//   const [count, setCount] = useState(0);

//   function changeColor() {
//     setCount( count + 1);
// console.log(count);
//     var letters = 'abcdefghijklmnopqrstuvwxyz';
//     letters.toUpperCase();
//     let randomLetter = '';
//     let randomNumber = '';

//     for (let i = 0; i <= 2; i++) {
//       var randomNum = Math.round(Math.random() * 26);
      
//       randomLetter += letters.charAt(randomNum);
//       //console.log(randomLetter);

//       randomNumber += Math.floor(Math.random() * 10).toString();
//       //console.log(randomLetter);
//     }
  
//     let str = randomLetter + randomNumber;
//     const randomColor = "#" + str.split('').sort(function(){return 0.5 - Math.random()}).join('');
//     console.log(randomColor);

//     setColorName(randomColor);
//   };

//   useEffect(()=>{
    
//   },[colorName])

//   return (
//     <div>
//       <h1 style={{backgroundColor: "blue"}}>This paragraph is blue due to global CSS</h1>
//       <h3 style={{backgroundColor: colorName}}>Background color will change</h3>
//       <button onClick={changeColor}>Change Color</button>
//     </div>
//   );
// }








// "use client"
// import './style.css'

// export default function Page() {
//   return (
//     <div>
//       <h1 className='main'> main h1 This paragraph is blue due to global CSS</h1>
//       <h2 className='main'> h2 main Page</h2>
//       <h3 className='main'>some text</h3>
//     </div>
//   );
// }







// "use client"
// import { useState } from 'react';
// import custom from '../custom.module.css';
// import other from '../other.module.css';
// import outside from '@/style/outside.module.css';
// import styles from './style.css';

// export default function Page() {
//   const [color, setColor] = useState("red");

//   const changeColor = () => {
//     setColor("green");
//   };

//   return (
//     <div>
//       <h1 className={styles.main}>Main h1 This paragraph is blue due to global CSS</h1>
//       <h2 className={custom.main}>h2 main Page</h2>
//       <h3 className={other.main}>Some text</h3>
//       <h3 className={outside.main}>Imported from outside the app</h3>
//       <button className={custom.red}>button1</button><br/>
//       <button className={custom.red}>button2</button><br/>
//       <button className={color === "red" ? custom.red : custom.green}>This is red</button><br/>
//       <button className={custom.green} onClick={changeColor}>This is green</button><br/>
//     </div>
//   );
// }











"use client"
import { useState } from 'react';
import custom from '../custom.module.css';
import other from '../other.module.css';
import outside from '@/style/outside.module.css';
import styles from './style.css';

export default function Page() {
  const [color, setColor] = useState("red")
  const {orange} = custom

  return (
    <div>
        <h2 style={{backgroundColor:color === "red"? "red": "green"}}>heading 2</h2>
        <h3 id={custom.orange}>Heading 3</h3>

        <h4 className={orange}>you.com</h4>
    </div>
  );
}
