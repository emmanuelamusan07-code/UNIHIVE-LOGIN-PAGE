import './LoginForm.css';

function LoginForm() {
  return (
    <div className="login-form">
      <h2 className="welcome-text">Welcome Back!</h2>
      <p className="subtitle">Sign in to continue</p>
      
      <div className="input-group">
        <input type="email" placeholder="Email" className="input-field" />
      </div>
      
      <div className="input-group">
        <input type="password" placeholder="Password" className="input-field" />
        <span className="forgot-link">Forgot Password?</span>
      </div>
      
      <button className="sign-in-btn">Sign In</button>
      
      <p className="terms-text">
        By signing in you agree to our <span className="link-text">terms</span> and <span className="link-text">conditions</span>
      </p>
    </div>
  );
}

export default LoginForm;