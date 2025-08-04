import { motion } from "framer-motion";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface PortfolioCardProps {
  slug: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  delay?: number;
}

export default function PortfolioCard({
  slug,
  title,
  description,
  image,
  tags,
  delay = 0
}: PortfolioCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -8 }}
      className="h-full"
    >
      <Link href={`/portfolio/${slug}`}>
        <Card className="h-full hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden border-gray-200">
          <div className="aspect-video overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 p-4 flex items-center justify-center">
            {/* Mini laptop mockup */}
            <div className="relative w-32 h-20">
              <div className="bg-gray-800 rounded-t-lg p-1 h-16">
                <div className="flex items-center space-x-1 mb-1">
                  <div className="w-1 h-1 rounded-full bg-red-500"></div>
                  <div className="w-1 h-1 rounded-full bg-yellow-500"></div>
                  <div className="w-1 h-1 rounded-full bg-green-500"></div>
                </div>
                <div className="bg-white rounded overflow-hidden h-10">
                  <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
              </div>
              <div className="bg-gray-700 h-2 rounded-b-lg"></div>
              <div className="bg-gray-600 h-1 rounded-b w-12 mx-auto mt-0.5"></div>
            </div>
          </div>
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {title}
            </h3>
            <p className="text-gray-600 mb-4">
              {description}
            </p>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag, index) => (
                <Badge key={index} variant="secondary" className="text-brand-blue bg-brand-light-blue">
                  {tag}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
