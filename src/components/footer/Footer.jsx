import "./footer.css";

const Footer = () => {
  return (
    <footer className="pie">
      <div className="footer-contenido">
        <p>Mi colección de discos · React · {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
};

export default Footer;
