import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function EventsAndOffers() {
  const events = [
    {
      title: "Happy Hour Fridays",
      date: "Every Friday • 5PM - 7PM",
      description:
        "Enjoy 2-for-1 cocktails and discounted starters to kick off the weekend in style.",
      cta: "Reserve a Spot",
    },
    {
      title: "Family Feast Sunday",
      date: "Every Sunday • All Day",
      description:
        "Special set menu for families — kids eat free with every adult meal.",
      cta: "Book Now",
    },
    {
      title: "Wine Tasting Evening",
      date: "October 15, 2025 • 7PM",
      description:
        "An exclusive evening of fine wines paired with our chef’s tasting menu.",
      cta: "Join Event",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto mt-16 px-4 md:mt-20">
      <h2 className="text-3xl font-semibold text-center mb-8">
        Events & Special Offers
      </h2>

      <div className="flex flex-col md:flex-row md:flex-wrap gap-6 justify-center">
        {events.map((event, index) => (
          <Card
            key={index}
            className="flex-1 min-w-[280px] max-w-sm shadow-md rounded-2xl hover:shadow-lg transition"
          >
            <CardHeader>
              <CardTitle className="text-xl">{event.title}</CardTitle>
              <p className="text-sm text-muted-foreground">{event.date}</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm">{event.description}</p>
              <Button className="w-full">{event.cta}</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
