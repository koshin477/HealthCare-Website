import wpIcon from "../assets/wp.png";

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-300"
    >
      <img src={wpIcon} alt="WhatsApp" className="w-7 h-7" />
    </a>
  );
}
