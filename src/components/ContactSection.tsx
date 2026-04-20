import { Mail, MapPin, Phone } from "lucide-react";

const ContactSection = () => (
  <section id="contact" className="py-20 bg-muted/50">
    <div className="container mx-auto px-4 max-w-2xl text-center">
      <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
        Get in Touch
      </h2>
      <p className="font-body text-muted-foreground mb-10">
        Have questions or want to place an order? Reach out to us anytime.
      </p>
      <div className="grid sm:grid-cols-3 gap-6 mb-12">
        {[
          { icon: Phone, label: "+91 98765 43210" },
          { icon: Mail, label: "hello@ruralfresh.in" },
          { icon: MapPin, label: "Village Gaon, India" },
        ].map(({ icon: Icon, label }) => (
          <div key={label} className="flex flex-col items-center gap-2">
            <Icon className="text-primary" size={28} />
            <span className="font-body text-sm text-foreground">{label}</span>
          </div>
        ))}
      </div>
      <form
        onSubmit={(e) => e.preventDefault()}
        className="space-y-4 text-left bg-card p-6 rounded-xl border shadow-sm"
      >
        <input
          type="text"
          placeholder="Your Name"
          className="w-full px-4 py-3 rounded-lg border bg-background text-foreground font-body text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full px-4 py-3 rounded-lg border bg-background text-foreground font-body text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <textarea
          rows={4}
          placeholder="Your Message"
          className="w-full px-4 py-3 rounded-lg border bg-background text-foreground font-body text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
        />
        <button
          type="submit"
          className="w-full bg-primary text-primary-foreground font-body font-semibold py-3 rounded-lg hover:opacity-90 transition-opacity"
        >
          Send Message
        </button>
      </form>
    </div>
  </section>
);

export default ContactSection;
