import { useState } from "react";


const Counter = () => {
    const [count, setCount] = useState(0)
    const [name, setName] = useState('Chara')
    const [isVerified, setIsVerified] = useState(true)

   const increaseCount = () => {
    setCount(count + 1);
   }

   const increaseCountByFive = () => {
    setCount(count + 5);
   }

   const changeMyName = () => {
    setName("Jude");
   }

   const removeVerification = () => {
    setIsVerified(!isVerified);
   }


  return (
    <div>
        <p>Status: {isVerified ? 'Yes' : 'No' } </p>
         <button onClick={removeVerification} >Remove</button>  
        <p>Number of count: {count} </p>
        {/* event handling */}
        <button onClick={increaseCount} >Increase</button>  
        <button onClick={increaseCountByFive} >Increase By 5</button>  
        <p>My name is: {name} </p>
        
        <button onClick={changeMyName} >Change name</button>  
    </div>
  )
}

export default Counter
