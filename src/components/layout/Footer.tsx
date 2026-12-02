import { portfolio } from "../../data/portfolio";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          © <span>{new Date().getFullYear()}</span> {portfolio.profile.name}
        </p>
        <p className="footer__built">
          feito com <i className="fa-solid fa-code" /> e café
        </p>
      </div>
    </footer>
  );
}
