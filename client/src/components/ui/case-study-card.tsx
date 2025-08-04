import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface CaseStudyCardProps {
  slug: string;
  title: string;
  subtitle?: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
  stats?: Array<{
    label: string;
    value: string;
  }>;
  delay?: number;
  layout?: "horizontal" | "vertical";
  featured?: boolean;
}

export default function CaseStudyCard({
  slug,
  title,
  subtitle,
  category,
  description,
  image,
  tags,
  stats,
  delay = 0,
  layout = "vertical",
  featured = false
}: CaseStudyCardProps) {
  const cardContent = (
    <Card className={`h-full hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden border-gray-200 ${
      featured ? "border-2 border-brand-blue" : ""
    }`}>
      {layout === "horizontal" ? (
        <div className="lg:flex">
          <div className="lg:w-1/2">
            <div className="aspect-video lg:aspect-square overflow-hidden">
              <img
                src={image}
                alt={title}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          </div>
          <div className="lg:w-1/2">
            <CardContent className="p-8 h-full flex flex-col justify-between">
              <div>
                {featured && (
                  <Badge className="mb-3 bg-brand-blue text-white">
                    Featured Case Study
                  </Badge>
                )}
                <div className="text-sm text-brand-blue font-medium mb-2">
                  {category}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {title}
                </h3>
                {subtitle && (
                  <p className="text-lg text-gray-700 mb-4">
                    {subtitle}
                  </p>
                )}
                <p className="text-gray-600 mb-6">
                  {description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {tags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="text-brand-blue bg-brand-light-blue">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
              
              {stats && (
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {stats.slice(0, 2).map((stat, index) => (
                    <div key={index} className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-brand-blue">
                        {stat.value}
                      </div>
                      <div className="text-sm text-gray-600">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}
              
              <Button variant="outline" className="w-full border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white">
                View Case Study
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </div>
        </div>
      ) : (
        <>
          <div className="aspect-video overflow-hidden">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>
          <CardContent className="p-6">
            {featured && (
              <Badge className="mb-3 bg-brand-blue text-white">
                Featured Case Study
              </Badge>
            )}
            <div className="text-sm text-brand-blue font-medium mb-2">
              {category}
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {title}
            </h3>
            {subtitle && (
              <p className="text-gray-700 mb-3">
                {subtitle}
              </p>
            )}
            <p className="text-gray-600 mb-4">
              {description}
            </p>
            
            {stats && (
              <div className="grid grid-cols-2 gap-2 mb-4">
                {stats.slice(0, 2).map((stat, index) => (
                  <div key={index} className="text-center p-2 bg-gray-50 rounded">
                    <div className="text-lg font-bold text-brand-blue">
                      {stat.value}
                    </div>
                    <div className="text-xs text-gray-600">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            <div className="flex flex-wrap gap-2 mb-4">
              {tags.map((tag, index) => (
                <Badge key={index} variant="secondary" className="text-brand-blue bg-brand-light-blue text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Read full case study</span>
              <ExternalLink className="h-4 w-4 text-brand-blue" />
            </div>
          </CardContent>
        </>
      )}
    </Card>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -8 }}
      className="h-full"
    >
      <Link href={`/portfolio/${slug}`}>
        {cardContent}
      </Link>
    </motion.div>
  );
}
