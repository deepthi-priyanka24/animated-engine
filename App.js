import Navbar from "./Navbar";
import Home from "./home";

const App = () => {
//logic

const mylink= "https://www.google.com";


  return ( 
    <div className="content">
    <Navbar />
    <Home />
      
      <a href={mylink}>My Link</a>

    </div>
  
    //jsxcode



  );
}
 
export default App ;
