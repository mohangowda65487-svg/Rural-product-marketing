import heroImg from "@/assets/hero-farm.jpg";

const HeroSection = () => (
  <section
    id="home"
    className="relative min-h-screen flex items-center justify-center overflow-hidden"
  >
    {/* Background image */}
    <img
      src={heroImg}
      alt="Fresh farm products"
      className="absolute inset-0 w-full h-full object-cover"
      width={1920}
      height={1080}
    />
    {/* Overlay */}
    <div className="absolute inset-0 bg-foreground/50" />
    {/* Content */}
    <div className="relative z-10 text-center max-w-3xl px-6">
      <h1 className="font-heading text-4xl md:text-6xl font-bold text-primary-foreground leading-tight mb-6">
        Fresh Rural Products Direct&nbsp;to&nbsp;You
      </h1>
      <p className="font-body text-lg md:text-xl text-primary-foreground/85 mb-8">
        Pure, natural, and straight from the farm — milk, ghee, butter and fresh vegetables delivered with love.
      </p>
      <a
        href="#products"
        className="inline-block bg-primary text-primary-foreground font-body font-semibold px-8 py-3 rounded-lg hover:opacity-90 transition-opacity"
      >
        Explore Products
      </a>
    </div>
  </section>
);

export default HeroSection;
