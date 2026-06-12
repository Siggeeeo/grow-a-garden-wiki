import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/guides">Guides</Link>
      <Link to="/">Home</Link>
      <Link to="/pets">Pets</Link>
      <Link to="/plants">Plants</Link>
      <Link to="/updates">Updates</Link>
    </nav>
  );
}

export default Navbar;
