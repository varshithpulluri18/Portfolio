import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiCode, FiPalette, FiZap, FiHeart } from 'react-icons/fi'

const About = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  const features = [
    {
      icon: FiCode,
      title: "Clean Code",
      description: "Writing maintainable, scalable, and efficient code that follows best practices."
    },
    {
      icon: FiPalette,
      title: "Creative Design",
      description: "Crafting beautiful and intuitive user interfaces that enhance user experience."
    },
    {
      icon: FiZap,
      title: "Fast Performance",
      description: "Optimizing applications for speed and performance across all devices."
    },
    {
      icon: FiHeart,
      title: "User Focused",
      description: "Putting users first in every design and development decision I make."
    }
  ]

  return (
    <section id="about" className="section bg-gray-50 dark:bg-slate-800/50">
      <div className="container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="gradient-text">Me</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              I'm a passionate developer with over 3 years of experience creating 
              digital solutions that combine functionality with beautiful design.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-bold mb-6">My Journey</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Started as a curious student who loved solving problems with code. 
                Over the years, I've evolved into a full-stack developer who enjoys 
                building end-to-end solutions that make a real impact.
              </p>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                I believe in continuous learning and staying up-to-date with the 
                latest technologies. When I'm not coding, you can find me exploring 
                new design trends, contributing to open source, or mentoring other developers.
              </p>
              <div className="flex flex-wrap gap-4">
                <span className="px-4 py-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full text-sm font-medium">
                  Problem Solver
                </span>
                <span className="px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium">
                  Team Player
                </span>
                <span className="px-4 py-2 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 rounded-full text-sm font-medium">
                  Lifelong Learner
                </span>
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="relative"
            >
              <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-8 text-white">
                <h4 className="text-xl font-bold mb-4">Quick Stats</h4>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span>Projects Completed</span>
                    <span className="font-bold">50+</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Years of Experience</span>
                    <span className="font-bold">3+</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Technologies Mastered</span>
                    <span className="font-bold">15+</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Coffee Cups ☕</span>
                    <span className="font-bold">∞</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            variants={containerVariants}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className="card text-center group"
                whileHover={{ y: -10 }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon size={24} />
                </div>
                <h4 className="text-xl font-bold mb-4">{feature.title}</h4>
                <p className="text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About