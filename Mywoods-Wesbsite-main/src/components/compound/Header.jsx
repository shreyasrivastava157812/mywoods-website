import { Link } from "react-router";
import Logo from "../molecule/Logo";

function Header() {
  return (
    <header className="header">
      <Link to="/" style={{ textDecoration: "none" }}>
        <Logo />
      </Link>

      <nav>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/woods">Woods</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/cms">CMS</Link></li>
        </ul>
      </nav>

      <Link to="/woods">
        <button className="btn">Explore Woods</button>
      </Link>
    </header>
  );
}

export default Header;