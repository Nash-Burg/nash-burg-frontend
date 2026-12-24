'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import BestsellerCard from '@/components/BestsellerCard';
import { SpinningText } from '@/components/magicui/spinning-text';
import { fadeInUp } from '@/utils/motion.variants';
import AnimatedCardGrid, { AnimatedCard } from '@/components/AnimatedCardGrid';

const BestsellersSection = () => {
  const sectionRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  // Set hasAnimated to true after the component mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      setHasAnimated(true);
    }, 1000); // Wait for initial animation to complete
    
    return () => clearTimeout(timer);
  }, []);

  // Bestsellers (keep in sync with src/data/menuData.ts)
  const bestsellers = [{
    id: 4,
    title: 'Classic Smash Beef',
    description: 'Juicy smashed beef patty seared crisp on the edges, with cheese, pickles and house sauce.',
    price: '₹119',
    imageSrc: '/Menu_Images/classic-smash-beef.jpeg',
    category: 'Burger - Smash Beef'
  }, {
    id: 9,
    title: 'Kung Fu Pops Spicy',
    description: 'Crunchy bite-sized pops tossed in a fiery, spicy sauce.',
    price: '₹169',
    imageSrc: '/Menu_Images/gobi-65.jpg',
    isSpicy: true,
    category: 'Pops'
  }, {
    id: 6,
    title: 'Nash Burg Double Chin Smash',
    description: 'Stacked smashed beef patties with double cheese and our signature sauce. Our biggest beef burger.',
    price: '₹159',
    imageSrc: '/Menu_Images/double-chin-smash.jpeg',
    category: 'Burger - Smash Beef'
  }];
  return (
    <section 
      ref={sectionRef}
      className="pt-8 pb-16 md:pt-12 md:pb-20 lg:pt-16 lg:pb-24 bg-gradient-to-b from-transparent via-orange-50 to-white relative overflow-hidden"
    >
      {/* Decorative elements with parallax */}
      <motion.div 
        className="absolute top-0 left-0 w-24 h-24 bg-your-orange/5 rounded-full -translate-x-1/2 -translate-y-1/2"
        style={{ y: scrollYProgress ? scrollYProgress.get() * 20 : 0 }}
      />
      <motion.div 
        className="absolute bottom-0 right-0 w-48 h-48 bg-your-orange/5 rounded-full translate-x-1/3 translate-y-1/3"
        style={{ y: scrollYProgress ? -scrollYProgress.get() * 20 : 0 }}
      />
      <motion.div 
        className="absolute top-1/4 left-10 w-12 h-12 bg-your-orange/10 rounded-full"
        style={{ y: scrollYProgress ? scrollYProgress.get() * 10 : 0 }}
      />
      
      <motion.div 
        className="absolute left-10 bottom-20 w-3 h-3 rounded-full bg-your-orange/40"
        animate={hasAnimated ? { 
          y: 0,
          opacity: 0.6
        } : { 
          y: [0, -15, 0],
          opacity: [0.4, 0.8, 0.4]
        }}
        transition={{
          duration: 3,
          repeat: hasAnimated ? 0 : Infinity,
          ease: "easeInOut"
        }}
        viewport={{ once: true }}
      ></motion.div>
      
      <motion.div 
        className="absolute right-1/3 top-40 w-4 h-4 rounded-full bg-your-orange/30"
        animate={hasAnimated ? { 
          y: 0,
          opacity: 0.5
        } : { 
          y: [0, -20, 0],
          opacity: [0.3, 0.7, 0.3]
        }}
        transition={{
          duration: 4,
          repeat: hasAnimated ? 0 : Infinity,
          ease: "easeInOut",
          delay: 1
        }}
        viewport={{ once: true }}
      ></motion.div>

      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <div className="flex flex-col items-center h-full">
          {/* Title with enhanced animation */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 font-display leading-tight">
              <motion.span
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                transition={{ delay: 0.3, duration: 0.5 }}
                viewport={{ once: true }}
                className="block mb-2"
              >
                Our Bestsellers
              </motion.span>
            </h2>
            <motion.p 
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              transition={{ delay: 0.7, duration: 0.5 }}
              viewport={{ once: true }}
              className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto mt-4 leading-relaxed"
            >
              Try our crowd favorites, featuring our signature smash burgers and
              crunchy pops that keep customers coming back.
            </motion.p>
          </motion.div>

          {/* Bestseller Cards Grid */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring" }}
            className="mt-8 md:mt-4"
          >
            <AnimatedCardGrid columns={{ sm: 1, md: 3, lg: 3 }} gap={8} staggerDelay={0.15}>
              {bestsellers.map((item, index) => (
                <AnimatedCard key={index}>
                  <motion.div
                    whileHover={{ scale: 1.04, boxShadow: '0 4px 32px #ffb34733' }}
                    transition={{ type: 'spring', stiffness: 200 }}
                  >
                    <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:scale-[1.03] transition-all duration-300 bg-white">
                      <div className="p-0">
                        <div className="relative">
                          <SpinningText className="text-your-orange bg-transparent text-[0.6rem]">
                            bestseller • bestseller • bestseller •
                          </SpinningText>
                          <BestsellerCard {...item} />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatedCard>
              ))}
            </AnimatedCardGrid>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BestsellersSection; 
