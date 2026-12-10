import { Link } from "react-router-dom";
export const Navbar = () => {
  return (  
    <nav> 
    <Link to="/">Accueil</Link>
    <Link to="/etudiants">Etudiants</Link>
    <Link to="/contact">Contact</Link>
  </ nav>
  );

};