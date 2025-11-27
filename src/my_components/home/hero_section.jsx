import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import bgImage from "../../assets/main-bg.avif";

const images = [
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cmVzdGF1cmFudHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500',
  'https://plus.unsplash.com/premium_photo-1661883237884-263e8de8869b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmVzdGF1cmFudHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500',
  'https://media.istockphoto.com/id/2196163507/photo/elegant-dining-setup-with-candles-at-night-in-a-stylish-restaurant.webp?a=1&b=1&s=612x612&w=0&k=20&c=OMmPy3RvDgYujN2TH7X_m0Rb-DHWh21pZRjMecb7b6U=',
  'https://images.unsplash.com/photo-1708793873401-e8c6c153b76a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8aW5kaWFuJTIwY3VycnklMjBmb29kfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500',
  'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8cGFydHklMjBwZW9wbGV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500',
  'https://images.unsplash.com/photo-1516554646385-7642248096d1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8d2FpdGVyfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500',
  'https://images.unsplash.com/photo-1579027989536-b7b1f875659b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fHJlc3RhdXJhbnR8ZW58MHx8MHx8fDA%3D'
]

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


export function HeroSection2() {
  return (
    <main id="hero_section"  className="relative w-full">
      {/* <div id="main-shadow" className="absolute w-full  backdrop-blur-xs h-full  z-0 right-0"></div> */}
      <div style={{backgroundColor:'hsl(0deg 18% 98%)'}}  className="max-w-[1200px]  z-10 mx-auto flex flex-col-reverse md:flex-row md:flex-wrap items-center justify-center  sm:px-6 md:px-0  gap-12 md:gap-8">
        {/* Left side - Text content */}
        <div  className="flex-1 w-1/1 text-center space-y-6">
          <h1 className="text-3xl text-center sm:text-4xl md:text-5xl lg:text-4xl font-extrabold leading-tight tracking-tight text-foreground mx-auto md:mx-0">
            Authentic Indian Cuisine in Your Area, Your Restaurant
          </h1>

          <p className="text-base md:text-xl text-muted-foreground max-w-xl mx-auto">
            Experience the vibrant flavors of India with our freshly prepared
            curries, sizzling tandoori, and warm hospitality.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-center pt-2">
            <Button size="lg" asChild>
              <Link to="/menu">View Menu</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="/#reservations">Book a Table</a>
            </Button>
          </div>
        </div>
        <div className="md:w-1/2 h-full flex flex-wrap gap-0">
          { [images[2]].map((img,index) => <div className="w-1/1 h-full"> 
              <img 
                key={index}
                className="block w-full min-h-full"
                alt="restaurant image"
                loading="lazy"
                src={img}
              />
              {/* <div style={{background:'hsl(0deg 0% 5%)'}} className="shadow-lg text-center text-foreground bg-black-200 bg-blue  md:px-10 py-5">
                  <span>Beutiful Decorations</span>
              </div> */}
            </div>) 
          }
        </div>

        {/* Right side - Image */}
        <div className="hidden  w-1/1 justify-center md:justify-end mb-0 md:mb-0">
          <div className="relative w-full max-w-[85%] sm:max-w-[80%] md:max-w-[90%] lg:max-w-[500px]">
            <img
              src={bgImage}
              alt="Delicious Indian curry served with rice and naan"
              className="rounded-2xl shadow-xl object-cover w-full md:h-full h-auto"
              loading="lazy"
            />
            {/* Subtle warm overlay for depth */}
            <div className="absolute inset-0 rounded-2xl from-orange-600/20 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
      {/* <div id="main-shadow" className="absolute w-full  h-full bg-black blur-[10px] top-0 z-10 right-0"></div> */}
    </main>
  );
}
