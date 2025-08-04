import AnimatedSection from "@/components/ui/animated-section";
import PortfolioCard from "@/components/ui/portfolio-card";
import { CASE_STUDIES } from "@/lib/constants";

export default function Portfolio() {
  const portfolioItems = CASE_STUDIES.map(study => ({
    slug: study.slug,
    title: study.title,
    description: study.results,
    image: study.image,
    tags: study.tags
  }));

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Portfolio
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Detailed case studies showcasing our expertise in transforming businesses through digital solutions
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
        </div>
      </section>
    </div>
  );
}
