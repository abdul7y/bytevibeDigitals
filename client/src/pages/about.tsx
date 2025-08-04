import { Heart, Rocket, Handshake } from "lucide-react";
import AnimatedSection from "@/components/ui/animated-section";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  const values = [
    {
      icon: Heart,
      title: "Client-Centric",
      description: "Every decision we make is guided by what's best for our clients' success and growth."
    },
    {
      icon: Rocket,
      title: "Innovation",
      description: "We stay ahead of technology trends to provide cutting-edge solutions that drive results."
    },
    {
      icon: Handshake,
      title: "Partnership",
      description: "We view ourselves as partners in your success, providing ongoing support and guidance."
    }
  ];

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              About ByteVibe Digitals
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're a full-stack digital agency specializing in e-commerce solutions for artisans, 
              small retailers, and handmade brands. Our mission is to make high-quality digital 
              transformation accessible to growing businesses.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <AnimatedSection animation="slideInLeft">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="Software development team collaborating in modern office"
                className="rounded-xl shadow-lg w-full"
              />
            </AnimatedSection>
            
            <AnimatedSection animation="slideInRight" className="mt-12 lg:mt-0">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-6 text-gray-600">
                <p>
                  Founded with a vision to democratize digital commerce, ByteVibe Digitals emerged 
                  from the understanding that small businesses and artisans deserve the same quality 
                  of digital tools as large corporations.
                </p>
                <p>
                  Our team combines technical expertise with a deep understanding of e-commerce challenges. 
                  We've helped dozens of businesses transform their digital presence, from local artisans 
                  to international retailers.
                </p>
                <p>
                  What sets us apart is our commitment to scaleable solutions - we build not just for today, 
                  but for your future growth. Every project is approached with the understanding that your 
                  business will evolve, and your digital infrastructure should grow with you.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <AnimatedSection key={value.title} delay={index * 0.1}>
                <Card className="h-full text-center hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-brand-blue rounded-full flex items-center justify-center mx-auto mb-6">
                      <value.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">
                      {value.title}
                    </h3>
                    <p className="text-gray-600">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Our Mission</h2>
            <div className="bg-brand-light-blue rounded-xl p-8">
              <p className="text-xl text-gray-800 leading-relaxed">
                "To empower small businesses, artisans, and handmade brands with professional-grade 
                digital solutions that drive growth, increase visibility, and create lasting customer 
                relationships—all without the complexity and cost barriers traditionally associated 
                with high-quality e-commerce development."
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
