function SocialLogins() {
<div className="social-icons">
  {/* Adding aria-label tells screen readers exactly what the button is for */}
  <button className="social-btn" aria-label="Sign in with Google">
    <i className="fa-brands fa-google"></i>
  </button>

  <button className="social-btn" aria-label="Sign in with Apple">
    <i className="fa-brands fa-apple"></i>
  </button>

  <button className="social-btn" aria-label="Sign in with Facebook">
    <i className="fa-brands fa-facebook"></i>
  </button>
</div>
}
export default SocialLogins;