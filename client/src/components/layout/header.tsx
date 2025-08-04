import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  title: string;
  subtitle?: string;
  description?: string;
  ctaText?: string;
  ctaLink?: string;
  backgroundImage?: string;
  variant?: "default" | "gradient" | "light";
}

export default function Header({
  title,
  subtitle,
  description,
  ctaText,
  ctaLink,
  backgroundImage,
  variant = "default"
}: HeaderProps) {
  const getBackgroundClass = () => {
    switch (variant) {
      case "gradient":
        return "gradient-bg text-white";
      case "light":
        return "bg-gray-50 text-gray-900";
      default:
        return "bg-white text-gray-900";
    }
  };

  const getTextClass = () => {
    switch (variant) {
      case "gradient":
        return "text-blue-100";
      default:
        return "text-gray-600";
    }
  };

  return (
    <section className={`py-24 lg:py-32 ${getBackgroundClass()}`}>
      {backgroundImage && (
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center">
          {subtitle && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className={`inline-block px-4 py-2 rounded-full text-sm font-medium mb-6 ${
                variant === "gradient" 
                  ? "bg-white/10 text-blue-200" 
                  : "bg-brand-blue/10 text-brand-blue"
              }`}>
                {subtitle}
              </span>
            </motion.div>
          )}
          
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {title}
          </motion.h1>
          
          {description && (
            <motion.p
              className={`text-xl max-w-3xl mx-auto mb-8 ${getTextClass()}`}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {description}
            </motion.p>
          )}
          
          {ctaText && ctaLink && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Link href={ctaLink}>
                <Button 
                  size="lg" 
                  className={
                    variant === "gradient"
                      ? "bg-white text-brand-blue hover:bg-gray-50 text-lg px-8 py-4"
                      : "bg-brand-blue text-white hover:bg-brand-dark-blue text-lg px-8 py-4"
                  }
                >
                  {ctaText}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
