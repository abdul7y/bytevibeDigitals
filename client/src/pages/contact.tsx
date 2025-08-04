import { useState } from "react";
import { motion } from "framer-motion";
import { Linkedin, Phone, Clock } from "lucide-react";
import AnimatedSection from "@/components/ui/animated-section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { COMPANY_INFO } from "@/lib/constants";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // TODO: Integrate with EmailJS
    // For now, simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: `Thank you ${formData.name}!`,
        description: "We'll get back to you within 24 hours.",
      });
      setFormData({ name: "", email: "", message: "" });
    }, 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Ready to Build Your Digital Future?
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Let's discuss how ByteVibe Digitals can help you build a platform that works for your business. 
              We offer a free, no-obligation consultation.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16">
            {/* Contact Form */}
            <AnimatedSection animation="slideInLeft">
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a message</h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                        Name
                      </label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="w-full"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="w-full"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                        Message
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your project..."
                        rows={6}
                        className="w-full"
                      />
                    </div>
                    
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-brand-blue hover:bg-brand-dark-blue"
                    >
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Contact Information */}
            <AnimatedSection animation="slideInRight" className="mt-12 lg:mt-0">
              <Card className="bg-gray-50">
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Get in Touch</h3>
                  
                  <div className="space-y-6">
                    <motion.div 
                      className="flex items-center"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="w-12 h-12 bg-brand-light-blue rounded-lg flex items-center justify-center mr-4">
                        <Linkedin className="w-6 h-6 text-brand-blue" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">LinkedIn</p>
                        <a 
                          href={COMPANY_INFO.linkedin} 
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-brand-blue hover:text-brand-dark-blue transition-colors font-medium"
                        >
                          @imabd456
                        </a>
                      </div>
                    </motion.div>
                    
                    <motion.div 
                      className="flex items-center"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="w-12 h-12 bg-brand-light-blue rounded-lg flex items-center justify-center mr-4">
                        <Phone className="w-6 h-6 text-brand-blue" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">WhatsApp</p>
                        <a 
                          href={`tel:${COMPANY_INFO.phone}`} 
                          className="text-brand-blue hover:text-brand-dark-blue transition-colors font-medium"
                        >
                          {COMPANY_INFO.phone}
                        </a>
                      </div>
                    </motion.div>
                    
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-brand-light-blue rounded-lg flex items-center justify-center mr-4">
                        <Clock className="w-6 h-6 text-brand-blue" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Response Time</p>
                        <p className="text-gray-900 font-medium">Within 24 hours</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-8 p-6 bg-white rounded-lg border border-gray-200">
                    <h4 className="font-semibold text-gray-900 mb-2">Free Consultation</h4>
                    <p className="text-gray-600 text-sm">
                      Book a 30-minute call to discuss your project requirements and get expert advice 
                      on your digital strategy.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
}
