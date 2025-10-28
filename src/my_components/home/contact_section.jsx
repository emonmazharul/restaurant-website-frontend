import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail } from "lucide-react";

export function LocationAndContact() {
  return (
    <section
      id="contact"
      className="w-full bg-background py-12 md:py-20 lg:py-28 px-4 sm:px-6 md:px-8"
    >
      <div className="max-w-[1200px] mx-auto flex flex-col items-center gap-12">
        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center mb-4">
          Find Us
        </h2>

        {/* Flex container: Contact + Map */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 w-full">
          {/* Contact Info */}
          <Card className="shadow-lg rounded-3xl flex-1">
            <CardContent className="p-8 flex flex-col gap-6">
              {/* Name & Address */}
              <div>
                <h3 className="text-xl sm:text-2xl font-semibold mb-2">
                  Anwar&apos;s
                </h3>
                <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
                  Hatfield Heath <br />
                  Chelmsford Road, Bishop&apos;s Stortford <br />
                  CM22 7EB
                </p>
              </div>

              {/* Contact Methods */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-base sm:text-lg">
                  <Phone className="w-5 h-5 text-orange-600" />
                  <a href="tel:+441234567890" className="hover:underline">
                    +44 1234 567890
                  </a>
                </div>
                <div className="flex items-center gap-3 text-base sm:text-lg">
                  <Mail className="w-5 h-5 text-orange-600" />
                  <a
                    href="mailto:info@anwars.co.uk"
                    className="hover:underline"
                  >
                    info@anwars.co.uk
                  </a>
                </div>
                <div className="flex items-center gap-3 text-base sm:text-lg">
                  <MapPin className="w-5 h-5 text-orange-600" />
                  <a
                    href="https://www.google.com/maps/place/CM22+7EB"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    Get Directions
                  </a>
                </div>
              </div>

              {/* Call to Action */}
              <Button
                asChild
                className="w-full py-3 sm:py-4 text-lg sm:text-xl rounded-2xl shadow-lg hover:shadow-xl transition-all mt-4"
              >
                <a href="tel:+441234567890">Call Now</a>
              </Button>
            </CardContent>
          </Card>

          {/* Map */}
          <div className="flex-1 rounded-3xl overflow-hidden shadow-lg h-[300px] sm:h-[350px] md:h-[400px]">
            <iframe
              src="https://www.google.com/maps?q=CM22+7EB&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
