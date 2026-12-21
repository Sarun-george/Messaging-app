import { Routes, Route} from "react-router";
import Home from "../pages/Home";
import Login from "../pages/login";
import Signup from "../pages/sign-up";

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Login/>}/>
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </div>
  );
}
export default App;
