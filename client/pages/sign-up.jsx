import {Link} from 'react-router-dom';


function Signup() {
  return (
    <div className="signup-container">
      <div className="signup-header">
        <h1>Create your account</h1>
      </div>
      <div className="signup-form">
        <form>
          <h2>USER SIGN UP</h2>
          <input type="text" name="username" placeholder="Username" />
          <input type="text" name="email" placeholder="E-mail" />
          <input type="number" name="mobile-number" placeholder="Mobile number" />
          <input type="password" name="password" placeholder="Password" />
          <input type="password" name="confirm-password" placeholder="Confirm Password" />
          <button className="signup-btn" type="submit">
            Sign up
          </button>
        </form>
        <div className="login-link">
          <p>Already have an account ?</p> <Link to="/">login</Link>
        </div>
      </div>
    </div>
  );
}

export default Signup;
