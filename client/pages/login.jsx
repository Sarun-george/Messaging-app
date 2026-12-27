import { Link,useNavigate } from "react-router-dom";

function Login() {

   const navigate = useNavigate();
  async function loginSubmit (event){
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const username = formData.get("username");
    const password = formData.get("password");

     try {
      const response = await fetch(`http://localhost:5000/login`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: username,
          password: password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Could not match the details");
      }
      navigate("/home");
    } catch (error) {
      console.error("Error information does'nt match:", error);
    }
  }
  return (
    <div className="login-container">
      <div className="login-header">
        <h1>Welcome to Messaging App</h1>
      </div>
      <div className="login-form">
        <form onSubmit={loginSubmit}>
          <h2>USER LOGIN</h2>
          <input type="text" name="username" placeholder="Username" />
          <input type="password" name="password" placeholder="Password" />
          <button className="login-btn" type="submit">
            Login
          </button>
        </form>
        <div className="account-creation">
          <p>Don't have an account yet ?</p> <Link to="/signup">Sign Up</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
