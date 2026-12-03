import { portfolio } from "../../data/portfolio";
import { Reveal } from "../motion/Reveal";

export function Footer() {
  return (
    <Reveal as="footer" className="footer" y={12}>
      <div className="container footer__inner">
        <p>
          © <span>{new Date().getFullYear()}</span> {portfolio.profile.name}
        </p>
        <p className="footer__built">
          feito com <i className="fa-solid fa-code" /> e café
        </p>
      </div>
    </Reveal>
  );
}
