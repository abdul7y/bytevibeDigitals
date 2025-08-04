import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  features?: string[];
  delay?: number;
  variant?: "primary" | "secondary";
}

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  features,
  delay = 0,
  variant = "primary"
}: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -8 }}
      className="h-full"
    >
      <Card className="h-full hover:shadow-xl transition-all duration-300 border-gray-200">
        <CardContent className="p-8">
          <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 ${
            variant === "primary" ? "bg-brand-blue" : "bg-gray-100"
          }`}>
            <Icon className={`w-8 h-8 ${
              variant === "primary" ? "text-white" : "text-brand-blue"
            }`} />
          </div>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            {title}
          </h3>
          
          <p className="text-gray-600 mb-6">
            {description}
          </p>
          
          {features && (
            <ul className="space-y-2">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center text-gray-600">
                  <div className={`w-1.5 h-1.5 rounded-full mr-3 ${
                    variant === "primary" ? "bg-brand-blue" : "bg-gray-400"
                  }`} />
                  {feature}
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
