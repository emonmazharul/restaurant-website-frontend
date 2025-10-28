import { Card, CardContent } from "@/components/ui/card";
import aboutImage from "../../assets/about-bg.avif";

export function AboutSection() {
  return (
    <section className="w-full bg-muted/30">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center gap-10 md:gap-16 px-4 sm:px-6 md:px-8 py-16 md:py-20 lg:py-28">
        {/* Text Section */}
        <div className="flex-1 text-center md:text-left space-y-5">
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
            About Us
          </h3>

          <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed max-w-md mx-auto md:mx-0">
            Meghni is a family-run Indian restaurant located in the heart of
            Bishop’s Stortford. We are passionate about bringing the authentic
            taste of India to the UK with a mix of timeless recipes and modern
            presentation.
          </p>

          <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed max-w-md mx-auto md:mx-0">
            Whether you are dining in with family, celebrating with friends, or
            ordering takeaway, we promise to deliver flavorful dishes made with
            fresh ingredients and plenty of love.
          </p>
        </div>

        {/* Image Section */}
        <div className="flex-1 w-full flex justify-center md:justify-end">
          <Card className="overflow-hidden shadow-xl rounded-2xl w-full max-w-[90%] sm:max-w-[80%] md:max-w-none">
            <CardContent className="p-0">
              <img
                src={aboutImage}
                className="block w-full h-72 sm:h-80 md:h-80 lg:h-[380px] object-cover"
                alt="An indian pupular curry"
                loading="lazy"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
