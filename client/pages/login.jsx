import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="login-container">
      <div className="login-header">
        <h1>Welcome to Messaging App</h1>
      </div>
      <div className="login-form">
        <form>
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
