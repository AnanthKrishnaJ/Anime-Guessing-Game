import { motion } from 'motion/react';

export function UmaMusumeLoader() {
  return (
    <div className="flex flex-col items-center justify-center">
      {/* Uma Musume Character */}
      <motion.div
        className="relative w-20 h-20 mb-4"
        animate={{ 
          x: [-20, 20, -20],
          rotate: [0, 5, -5, 0]
        }}
        transition={{ 
          duration: 1.5, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
      >
        {/* Horse Girl Body */}
        <motion.div
          className="absolute inset-0"
          animate={{ 
            scaleY: [1, 1.1, 1],
            scaleX: [1, 0.95, 1]
          }}
          transition={{ 
            duration: 0.8, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
        >
          {/* Head */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-gradient-to-br from-pink-200 to-pink-300 rounded-full border-2 border-pink-400">
            {/* Horse Ears */}
            <div className="absolute -top-2 left-1 w-2 h-3 bg-pink-300 rounded-full transform rotate-12"></div>
            <div className="absolute -top-2 right-1 w-2 h-3 bg-pink-300 rounded-full transform -rotate-12"></div>
            {/* Eyes */}
            <div className="absolute top-2 left-1.5 w-1 h-1 bg-black rounded-full"></div>
            <div className="absolute top-2 right-1.5 w-1 h-1 bg-black rounded-full"></div>
          </div>
          
          {/* Body */}
          <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-6 h-8 bg-gradient-to-br from-purple-200 to-purple-300 rounded-lg border-2 border-purple-400"></div>
          
          {/* Arms */}
          <motion.div
            className="absolute top-8 left-2 w-2 h-6 bg-pink-200 rounded-full border border-pink-300"
            animate={{ rotate: [0, 20, -20, 0] }}
            transition={{ duration: 0.6, repeat: Infinity }}
          ></motion.div>
          <motion.div
            className="absolute top-8 right-2 w-2 h-6 bg-pink-200 rounded-full border border-pink-300"
            animate={{ rotate: [0, -20, 20, 0] }}
            transition={{ duration: 0.6, repeat: Infinity }}
          ></motion.div>
          
          {/* Legs */}
          <motion.div
            className="absolute bottom-0 left-3 w-2 h-6 bg-pink-200 rounded-full border border-pink-300"
            animate={{ rotate: [0, 30, -30, 0] }}
            transition={{ duration: 0.4, repeat: Infinity }}
          ></motion.div>
          <motion.div
            className="absolute bottom-0 right-3 w-2 h-6 bg-pink-200 rounded-full border border-pink-300"
            animate={{ rotate: [0, -30, 30, 0] }}
            transition={{ duration: 0.4, repeat: Infinity, delay: 0.2 }}
          ></motion.div>
          
          {/* Tail */}
          <motion.div
            className="absolute top-8 -right-1 w-1 h-4 bg-pink-300 rounded-full"
            animate={{ rotate: [0, 15, -15, 0] }}
            transition={{ duration: 0.5, repeat: Infinity }}
          ></motion.div>
        </motion.div>
      </motion.div>
      
      {/* Running Effects */}
      <div className="flex space-x-1 mb-2">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="w-2 h-1 bg-gray-400 rounded-full"
            animate={{
              scaleX: [1, 1.5, 1],
              opacity: [0.3, 0.8, 0.3]
            }}
            transition={{
              duration: 0.6,
              repeat: Infinity,
              delay: i * 0.2
            }}
          />
        ))}
      </div>
      
      {/* Loading Text */}
      <motion.p
        className="text-muted-foreground text-center"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        Galloping through the wild to find animals...
      </motion.p>
      
      {/* Speed Lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute top-1/2 w-8 h-0.5 bg-gradient-to-r from-transparent to-blue-300 rounded-full"
            style={{ top: `${40 + i * 8}%` }}
            animate={{
              x: [100, -100],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: i * 0.1
            }}
          />
        ))}
      </div>
    </div>
  );
}