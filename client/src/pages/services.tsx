import { Store, TrendingUp, CreditCard, Smartphone, Cloud } from "lucide-react";
import AnimatedSection from "@/components/ui/animated-section";
import ServiceCard from "@/components/ui/service-card";

export default function Services() {
  const coreServices = [
    {
      icon: Store,
      title: "High-Converting E-commerce Stores",
      description: "Beautiful, mobile-optimized stores built on Shopify, WooCommerce, and custom platforms. We focus on user experience that drives conversions.",
      features: [
        "Mobile-first design",
        "Fast loading speeds",
        "Payment gateway integration",
        "Inventory management"
      ]
    },
    {
      icon: TrendingUp,
      title: "Free Organic Traffic & SEO",
      description: "SEO-optimized architecture and content strategy that brings qualified traffic to your store without paid advertising.",
      features: [
        "Technical SEO audit",
        "Keyword research & targeting",
        "Content optimization",
        "Local SEO setup"
      ]
    },
    {
      icon: CreditCard,
      title: "Optimized Checkout & Conversions",
      description: "Streamlined checkout processes and conversion optimization that turn more visitors into paying customers.",
      features: [
        "A/B tested checkout flows",
        "Abandoned cart recovery",
        "Trust signals & security",
        "Analytics & optimization"
      ]
    }
  ];

  const extendedServices = [
    {
      icon: Smartphone,
      title: "Custom Mobile & Web Apps",
      description: "We design and build bespoke applications to extend your brand's reach, whether it's a customer-facing app or an internal tool for your team.",
      features: [
        "React Native mobile apps",
        "Progressive web apps (PWA)",
        "Custom web applications",
        "API development & integration"
      ]
    },
    {
      icon: Cloud,
      title: "ERP Systems & Cloud Deployments",
      description: "Need a custom inventory system or a scalable database? We develop ERP solutions and handle secure cloud deployments on AWS, Azure, and Google Cloud.",
      features: [
        "Custom ERP development",
        "Cloud infrastructure setup",
        "Database design & optimization",
        "Security & compliance"
      ]
    }
  ];

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Our Services
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive digital solutions for growing businesses
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* E-commerce Core Services */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              The E-commerce Core
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              As a full-stack agency, we specialize in building the e-commerce platforms that drive your business. 
              We handle the entire process from store design to launch, ensuring your online presence is both powerful and profitable.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {coreServices.map((service, index) => (
              <ServiceCard
                key={service.title}
                icon={service.icon}
                title={service.title}
                description={service.description}
                features={service.features}
                delay={index * 0.1}
                variant="primary"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Extended Services */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Beyond the Storefront: Our Full Stack of Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Your business needs more than just a website. As you grow, you'll need custom tools, scalable infrastructure, 
              and more. Our full-stack expertise is ready when you are.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {extendedServices.map((service, index) => (
              <ServiceCard
                key={service.title}
                icon={service.icon}
                title={service.title}
                description={service.description}
                features={service.features}
                delay={index * 0.1}
                variant="secondary"
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
