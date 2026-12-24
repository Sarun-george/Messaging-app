import { Routes, Route} from "react-router";
import Home from "../pages/Home";
import Login from "../pages/login";
import Signup from "../pages/sign-up";
import Settings from "../pages/settings";

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Login/>}/>
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<Home />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </div>
  );
}
export default App;
