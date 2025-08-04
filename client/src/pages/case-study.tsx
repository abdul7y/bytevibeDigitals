import { useRoute } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import AnimatedSection from "@/components/ui/animated-section";
import { DeviceMockups } from "@/components/ui/device-mockups";
import { CASE_STUDIES } from "@/lib/constants";

export default function CaseStudy() {
  const [, params] = useRoute("/portfolio/:slug");
  const slug = params?.slug;

  const caseStudy = CASE_STUDIES.find(study => study.slug === slug);

  if (!caseStudy) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Case Study Not Found</h1>
          <Link href="/portfolio">
            <Button>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Portfolio
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const challenges = [
    "Legacy system integration with modern frontend",
    "Maintaining SEO rankings during migration", 
    "Complex product variant management",
    "Mobile performance optimization"
  ];

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/portfolio">
            <Button variant="ghost" className="mb-6">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Portfolio
            </Button>
          </Link>
          
          <AnimatedSection>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              {caseStudy.title}
            </h1>
            <p className="text-xl text-gray-600 mb-6">
              {caseStudy.subtitle}
            </p>
            <div className="flex flex-wrap gap-2">
              {caseStudy.tags.map((tag) => (
                <Badge key={tag} className="bg-brand-blue text-white">
                  {tag}
                </Badge>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Device Mockups */}
      <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="scaleIn">
            <DeviceMockups image={caseStudy.image} title={caseStudy.title} />
          </AnimatedSection>
        </div>
      </section>

      {/* Case Study Content */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {/* Problem */}
            <AnimatedSection>
              <div className="bg-red-50 rounded-xl p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-bold">!</span>
                  </div>
                  The Problem
                </h2>
                <p className="text-gray-700 text-lg leading-relaxed">
                  {caseStudy.problem}
                </p>
              </div>
            </AnimatedSection>

            {/* Solution */}
            <AnimatedSection>
              <div className="bg-blue-50 rounded-xl p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <div className="w-8 h-8 bg-brand-blue rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-bold">✓</span>
                  </div>
                  The Solution
                </h2>
                <p className="text-gray-700 text-lg leading-relaxed">
                  {caseStudy.solution}
                </p>
              </div>
            </AnimatedSection>

            {/* Challenges */}
            <AnimatedSection>
              <div className="bg-yellow-50 rounded-xl p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-bold">⚡</span>
                  </div>
                  Key Challenges
                </h2>
                <ul className="space-y-3">
                  {challenges.map((challenge, index) => (
                    <motion.li
                      key={index}
                      className="flex items-start text-gray-700"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                      <span className="text-lg">{challenge}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>

            {/* Results */}
            <AnimatedSection>
              <div className="bg-green-50 rounded-xl p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-bold">★</span>
                  </div>
                  The Results
                </h2>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  {caseStudy.results}
                </p>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Features:</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {caseStudy.features.map((feature, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center text-gray-700"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3" />
                      <span>{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Let's discuss how we can help you achieve similar results.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-brand-blue hover:bg-brand-dark-blue">
                Get a Free Consultation
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
