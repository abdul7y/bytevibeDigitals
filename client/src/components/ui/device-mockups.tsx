import { motion } from "framer-motion";

interface DeviceMockupsProps {
  image: string;
  title: string;
}

export function DeviceMockups({ image, title }: DeviceMockupsProps) {
  return (
    <div className="relative w-full max-w-6xl mx-auto">
      {/* Main laptop mockup */}
      <motion.div
        className="relative z-10"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="relative bg-gray-800 rounded-t-xl p-2 mx-auto max-w-4xl">
          <div className="flex items-center space-x-2 mb-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <div className="bg-white rounded-lg overflow-hidden aspect-video">
            <img
              src={image}
              alt={`${title} - Laptop View`}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="bg-gray-700 h-6 rounded-b-xl mx-auto max-w-4xl"></div>
        <div className="bg-gray-600 h-2 rounded-b-lg mx-auto w-32 mt-1"></div>
      </motion.div>

      {/* Tablet mockup - positioned on the right */}
      <motion.div
        className="absolute -right-4 top-16 z-20 hidden lg:block"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="bg-gray-800 rounded-xl p-3 w-48">
          <div className="bg-white rounded-lg overflow-hidden aspect-[3/4]">
            <img
              src={image}
              alt={`${title} - Tablet View`}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </motion.div>

      {/* Mobile mockup - positioned on the left */}
      <motion.div
        className="absolute -left-4 top-32 z-20 hidden lg:block"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <div className="bg-gray-800 rounded-2xl p-2 w-32">
          <div className="bg-white rounded-xl overflow-hidden aspect-[9/16]">
            <img
              src={image}
              alt={`${title} - Mobile View`}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-16 h-1 bg-gray-600 rounded-full mx-auto mt-2"></div>
        </div>
      </motion.div>
    </div>
  );
}