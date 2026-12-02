import { portfolio } from "../../data/portfolio";

export function WhatsAppFab() {
  const number = portfolio.contact.whatsappNumber;
  if (!number) return null;

  return (
    <a
      href={`https://wa.me/${number}`}
      id="whatsappFab"
      className="whatsapp-fab"
      target="_blank"
      rel="noopener"
      aria-label="Conversar no WhatsApp"
    >
      <i className="fa-brands fa-whatsapp" />
    </a>
  );
}
