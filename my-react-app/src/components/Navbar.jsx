export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <h2 className="logo">E-sheba</h2>
        <ul className="nav-menu">
            <div className="nav_content">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#application">Application</a></li>
          <li><a href="#history">History</a></li>
          </div>
          <li><a href="#login" className="login-btn">Log in</a></li>
          <li><a href="#signup" className="signup-btn">Sign up</a></li>
        </ul>
      </div>
    </nav>
  );
}
