export default function Footer(){
    
    const handlealert = (event) =>{
            alert("Thanks for clicking")
        }
          
    return(
        <>
        <h1>Displaying Alert message after clicking the Button:</h1>

        <button onClick={handlealert}>Click Me</button>
        </>
    )
}