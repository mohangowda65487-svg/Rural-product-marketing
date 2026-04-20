import aboutImg from "@/assets/about-farmers.jpg";

const AboutSection = () => (
  <section id="about" className="py-20">
    <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
      <div className="md:w-1/2">
        <img
          src={aboutImg}
          alt="Rural farmers working in fields"
          loading="lazy"
          width={1200}
          height={800}
          className="rounded-xl shadow-md w-full object-cover max-h-[420px]"
        />
      </div>
      <div className="md:w-1/2">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
          From Our Farms to Your Table
        </h2>
        <p className="font-body text-muted-foreground leading-relaxed mb-4">
          We work directly with rural farming communities who practise traditional, chemical-free
          agriculture. Every product you buy supports local livelihoods and preserves age-old
          farming wisdom passed down through generations.
        </p>
        <p className="font-body text-muted-foreground leading-relaxed">
          Our mission is simple — bring the freshest, most authentic rural products to your
          doorstep while ensuring fair prices for the hardworking farmers who grow and
          prepare them with care.
        </p>
      </div>
    </div>
  </section>
);

export default AboutSection;
