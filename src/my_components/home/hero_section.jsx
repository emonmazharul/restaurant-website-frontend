import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import bgImage from "../../assets/main-bg.avif";
export function HeroSection() {
  return (
    <section className="w-full bg-background">
      <div className="max-w-[1200px] mx-auto flex flex-col-reverse md:flex-row items-center justify-between px-4 sm:px-6 md:px-8 py-16 md:py-20 lg:py-28 gap-12 md:gap-8">
        {/* Left side - Text content */}
        <div className="flex-1 text-center md:text-left space-y-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold leading-tight tracking-tight text-foreground max-w-xl mx-auto md:mx-0">
            Authentic Indian Cuisine in Hatfield Heath, Bishop’s Stortford
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-md mx-auto md:mx-0">
            Experience the vibrant flavors of India with our freshly prepared
            curries, sizzling tandoori, and warm hospitality.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-2">
            <Button size="lg" asChild>
              <Link to="/menu">View Menu</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="/#reservations">Book a Table</a>
            </Button>
          </div>
        </div>

        {/* Right side - Image */}
        <div className="flex-1 flex justify-center md:justify-end mb-0 md:mb-0">
          <div className="relative w-full max-w-[85%] sm:max-w-[80%] md:max-w-[90%] lg:max-w-[500px]">
            <img
              src={bgImage}
              alt="Delicious Indian curry served with rice and naan"
              className="rounded-2xl shadow-xl object-cover w-full md:h-full h-auto"
              loading="lazy"
            />
            {/* Subtle warm overlay for depth */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-orange-600/20 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
