import Logo from './components/LogoSection/Logo';
import LoginForm from './components/Input Section/LoginForm';
import './App.css';

function App() {
  return (
    <div className="main-page">
      <div className="login-card">
        <Logo />
        <LoginForm />
        <div className="app-footer">
          <p className="signup-text">
            Don't have an account? <span className="link-text">Sign Up</span>
          </p>
          <div className="contact-links">
            <span>About Us</span>
            <span className="separator">•</span>
            <span>Contact Us</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;