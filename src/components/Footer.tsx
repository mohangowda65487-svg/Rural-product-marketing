const Footer = () => (
  <footer className="bg-foreground text-primary-foreground py-8">
    <div className="container mx-auto px-4 text-center">
      <p className="font-heading text-lg font-semibold mb-2">🌿 RuralFresh</p>
      <p className="font-body text-sm text-primary-foreground/70">
        © {new Date().getFullYear()} RuralFresh. Bringing nature's best to your home.
      </p>
    </div>
  </footer>
);

export default Footer;
