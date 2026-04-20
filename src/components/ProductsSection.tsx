import milkImg from "@/assets/product-milk.jpg";
import gheeImg from "@/assets/product-ghee.jpg";
import butterImg from "@/assets/product-butter.jpg";
import vegImg from "@/assets/product-vegetables.jpg";

const products = [
  {
    name: "Farm Fresh Milk",
    desc: "Pure, unprocessed cow milk delivered fresh every morning from local farms.",
    img: milkImg,
  },
  {
    name: "Traditional Ghee",
    desc: "Hand-churned desi ghee made using age-old methods for rich flavour and aroma.",
    img: gheeImg,
  },
  {
    name: "Homemade Butter",
    desc: "Creamy, natural butter made from fresh cream — no preservatives, no additives.",
    img: butterImg,
  },
  {
    name: "Organic Vegetables",
    desc: "Seasonal vegetables grown naturally without chemicals, picked fresh for you.",
    img: vegImg,
  },
];

const ProductsSection = () => (
  <section id="products" className="py-20 bg-muted/50">
    <div className="container mx-auto px-4">
      <h2 className="font-heading text-3xl md:text-4xl font-bold text-center text-foreground mb-4">
        Our Products
      </h2>
      <p className="font-body text-center text-muted-foreground mb-12 max-w-xl mx-auto">
        Handpicked goodness from rural India — every product is a promise of purity.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((p) => (
          <div
            key={p.name}
            className="group bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow border"
          >
            <div className="overflow-hidden">
              <img
                src={p.img}
                alt={p.name}
                loading="lazy"
                width={800}
                height={800}
                className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-5">
              <h3 className="font-heading text-xl font-semibold text-foreground mb-2">{p.name}</h3>
              <p className="font-body text-sm text-muted-foreground">{p.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ProductsSection;
