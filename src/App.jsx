
import { useState } from "react";
import Courses from "./Pages/Courses";
import Dashboard from "./Pages/Dashboard";
import Navbar from "./Combonents/Navbar";
import Tasks from "./Pages/Task";


function App() {
   const [username , setusername] = useState({user:"Najma"});
  
  return (
    <div className="container">
      {/* <Dashboard/> */}
    <Navbar username={username.user}/>
      {/* <Courses /> */}
      <Tasks />
    </div>
  );
}

export default App;
