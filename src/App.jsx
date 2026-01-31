import { useState } from "react"
import Footer from "./assets/components/Footer";

export default function App(){
  const [showMessage , setshowMessage] = useState(false);
  return(
    <>
    <h1>Making text visible after clicking button:</h1>
    <button onClick={() =>setshowMessage(!showMessage)}>Click</button>
    
    {showMessage&&(
      <>
    <p>
      Hello Thanks for visiting this page.I hope your day ends with great and lovable feeling.
    </p>
    </>
    )}

    <Footer></Footer>
    </>

  )
}