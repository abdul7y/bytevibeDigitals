import { motion } from "framer-motion";
import { Link } from "wouter";
import { Store, Search, ShoppingCart, ArrowRight } from "lucide-react";
import AnimatedSection from "@/components/ui/animated-section";
import ServiceCard from "@/components/ui/service-card";
import PortfolioCard from "@/components/ui/portfolio-card";
import { Button } from "@/components/ui/button";
import { CASE_STUDIES } from "@/lib/constants";

export default function Home() {
  const coreServices = [
    {
      icon: Store,
      title: "E-commerce Development",
      description: "We build beautiful, mobile-optimized stores on platforms like Shopify and WooCommerce."
    },
    {
      icon: Search,
      title: "Organic Traffic & SEO",
      description: "We build SEO-friendly storefronts and provide strategies to attract organic traffic."
    },
    {
      icon: ShoppingCart,
      title: "Optimized Checkout & Conversions",
      description: "We design fast, intuitive websites that guide visitors straight to checkout, turning more clicks into customers."
    }
  ];

  const portfolioItems = CASE_STUDIES.map(study => ({
    slug: study.slug,
    title: study.title,
    description: study.results,
    image: study.image,
    tags: study.tags
  }));

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="gradient-bg text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                  E-commerce Solutions for{" "}
                  <span className="text-blue-200">
                    Artisans, Small Retailers & Handmade Brands
                  </span>
                </h1>
              </motion.div>
              
              <motion.p
                className="mt-6 text-xl text-blue-100"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                We craft beautiful, high-converting online stores that attract more customers—without the tech headaches.
              </motion.p>
              
              <motion.div
                className="mt-8"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <Link href="/contact">
                  <Button 
                    size="lg" 
                    className="bg-white text-brand-blue hover:bg-gray-50 text-lg px-8 py-4"
                  >
                    Let's Build Something
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </motion.div>
            </div>
            
            <div className="lg:col-span-5 mt-12 lg:mt-0">
              <motion.img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="E-commerce dashboard interface"
                className="rounded-xl shadow-2xl w-full"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-4">
              Your E-commerce Partner for Growth
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              As a full-stack agency, we specialize in building the e-commerce platforms that drive your business. 
              We handle the entire process from store design to launch.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coreServices.map((service, index) => (
              <ServiceCard
                key={service.title}
                icon={service.icon}
                title={service.title}
                description={service.description}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-4">
              Our Work: Success Stories
            </h2>
            <p className="text-xl text-gray-600">
              See how we've helped businesses transform their digital presence
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {portfolioItems.map((item, index) => (
              <PortfolioCard
                key={item.slug}
                slug={item.slug}
                title={item.title}
                description={item.description}
                image={item.image}
                tags={item.tags}
                delay={index * 0.1}
              />
            ))}
          </div>

          <AnimatedSection className="text-center mt-12">
            <Link href="/portfolio">
              <Button variant="outline" size="lg" className="border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white">
                View All Case Studies
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
