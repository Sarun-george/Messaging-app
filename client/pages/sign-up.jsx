import { Link } from "react-router-dom";

function Signup() {
  async function signSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const username = formData.get("username");
    const email = formData.get("email");
    const mobileno = formData.get("mobile-number");
    const password = formData.get("password");
    const confirm_password = formData.get("confirm-password");

    try {
      if (password !== confirm_password) {
        console.error("Passwords do not match");
        return;
      }
      const response = await fetch(`http://localhost:5000/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: username,
          email: email,
          mobile_number: mobileno,
          password_hash: password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Could not save score");
      }
    } catch (error) {
      console.error("Error submitting leaderboard:", error);
    }
  }

  return (
    <div className="signup-container">
      <div className="signup-header">
        <h1>Create your account</h1>
      </div>
      <div className="signup-form">
        <form onSubmit={signSubmit}>
          <h2>USER SIGN UP</h2>
          <input type="text" name="username" placeholder="Username" />
          <input type="text" name="email" placeholder="E-mail" />
          <input
            type="number"
            name="mobile-number"
            placeholder="Mobile number"
          />
          <input type="password" name="password" placeholder="Password" />
          <input
            type="password"
            name="confirm-password"
            placeholder="Confirm Password"
          />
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
