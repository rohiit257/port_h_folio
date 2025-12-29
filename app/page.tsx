'use client'

import { motion } from 'framer-motion'
import styles from './page.module.css'

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

export default function Home() {
  return (
    <main className={styles.container}>
      {/* Header Section */}
      <motion.header 
        className={styles.header}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className={styles.name}>Hainy Chugria</h1>
          <p className={styles.title}>Developer & B.Tech Student</p>
        </motion.div>
        
        <motion.p 
          className={styles.heroTagline}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Crafting digital experiences with code and creativity
        </motion.p>
        
        <motion.p 
          className={styles.heroDescription}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Computer Science student at VESIT, graduating in 2026. Passionate about building innovative web solutions. 
          I transform ideas into elegant, user-friendly applications that make a difference.
        </motion.p>

        <motion.div 
          className={styles.heroActions}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <motion.a 
            href="#contact-heading"
            className={styles.primaryButton}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            Get in Touch
          </motion.a>
          <motion.a 
            href="#projects"
            className={styles.secondaryButton}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            View Projects
          </motion.a>
        </motion.div>
      </motion.header>

      {/* About Section */}
      <motion.section 
        className={styles.section}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <h2 className={styles.sectionTitle}>About</h2>
        <p className={styles.aboutText}>
          I'm a Computer Science student at VESIT (Vivekanand Education Society's Institute of Technology), 
          graduating in 2026. Passionate about creating beautiful and functional web experiences, 
          I love turning complex problems into simple, elegant solutions through code.
        </p>
        <p className={styles.aboutText}>
          Currently exploring the intersection of design and development, I'm always eager to learn new technologies 
          and collaborate on meaningful projects.
        </p>
      </motion.section>

      {/* Skills Section */}
      <motion.section 
        className={styles.section}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
      >
        <h2 className={styles.sectionTitle}>Skills</h2>
        <p className={styles.sectionSubtitle}>
          Technologies and tools I work with to bring ideas to life
        </p>
        
        <motion.div 
          className={styles.skillsGrid}
          variants={staggerContainer}
        >
          <motion.div className={styles.skillCategory} variants={fadeInUp} transition={{ duration: 0.6, ease: 'easeOut' }}>
            <h3 className={styles.skillCategoryTitle}>Programming Languages</h3>
            <div className={styles.skillItems}>
              <div className={styles.skillItem}>
                <div className={styles.skillHeader}>
                  <span className={styles.skillName}>JavaScript</span>
                  <span className={styles.skillLevel}>Advanced</span>
                </div>
                <div className={styles.skillBar}>
                  <motion.div 
                    className={styles.skillBarFill}
                    initial={{ width: 0 }}
                    whileInView={{ width: '90%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                  />
                </div>
              </div>
              <div className={styles.skillItem}>
                <div className={styles.skillHeader}>
                  <span className={styles.skillName}>TypeScript</span>
                  <span className={styles.skillLevel}>Intermediate</span>
                </div>
                <div className={styles.skillBar}>
                  <motion.div 
                    className={styles.skillBarFill}
                    initial={{ width: 0 }}
                    whileInView={{ width: '75%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
                  />
                </div>
              </div>
              <div className={styles.skillItem}>
                <div className={styles.skillHeader}>
                  <span className={styles.skillName}>Python</span>
                  <span className={styles.skillLevel}>Intermediate</span>
                </div>
                <div className={styles.skillBar}>
                  <motion.div 
                    className={styles.skillBarFill}
                    initial={{ width: 0 }}
                    whileInView={{ width: '80%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                  />
                </div>
              </div>
              <div className={styles.skillItem}>
                <div className={styles.skillHeader}>
                  <span className={styles.skillName}>Java</span>
                  <span className={styles.skillLevel}>Intermediate</span>
                </div>
                <div className={styles.skillBar}>
                  <motion.div 
                    className={styles.skillBarFill}
                    initial={{ width: 0 }}
                    whileInView={{ width: '70%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
                  />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div className={styles.skillCategory} variants={fadeInUp} transition={{ duration: 0.6, ease: 'easeOut' }}>
            <h3 className={styles.skillCategoryTitle}>Frameworks & Libraries</h3>
            <div className={styles.skillTags}>
              <motion.span 
                className={styles.skillTag}
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ duration: 0.2 }}
              >React</motion.span>
              <motion.span 
                className={styles.skillTag}
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ duration: 0.2 }}
              >Next.js</motion.span>
              <motion.span 
                className={styles.skillTag}
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ duration: 0.2 }}
              >Node.js</motion.span>
              <motion.span 
                className={styles.skillTag}
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ duration: 0.2 }}
              >Express</motion.span>
              <motion.span 
                className={styles.skillTag}
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ duration: 0.2 }}
              >Framer Motion</motion.span>
              <motion.span 
                className={styles.skillTag}
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ duration: 0.2 }}
              >Tailwind CSS</motion.span>
            </div>
          </motion.div>

          <motion.div className={styles.skillCategory} variants={fadeInUp} transition={{ duration: 0.6, ease: 'easeOut' }}>
            <h3 className={styles.skillCategoryTitle}>Tools & Technologies</h3>
            <div className={styles.skillTags}>
              <motion.span 
                className={styles.skillTag}
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ duration: 0.2 }}
              >Git & GitHub</motion.span>
              <motion.span 
                className={styles.skillTag}
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ duration: 0.2 }}
              >MongoDB</motion.span>
              <motion.span 
                className={styles.skillTag}
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ duration: 0.2 }}
              >PostgreSQL</motion.span>
              <motion.span 
                className={styles.skillTag}
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ duration: 0.2 }}
              >REST APIs</motion.span>
              <motion.span 
                className={styles.skillTag}
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ duration: 0.2 }}
              >VS Code</motion.span>
              <motion.span 
                className={styles.skillTag}
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ duration: 0.2 }}
              >Figma</motion.span>
              <motion.span 
                className={styles.skillTag}
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ duration: 0.2 }}
              >Postman</motion.span>
              <motion.span 
                className={styles.skillTag}
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ duration: 0.2 }}
              >Docker</motion.span>
            </div>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Projects Section */}
      <motion.section 
        id="projects"
        className={styles.section}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
      >
        <h2 className={styles.sectionTitle}>Projects</h2>
        <p className={styles.sectionSubtitle}>
          A collection of my recent work showcasing my skills and creativity
        </p>
        <div className={styles.projectsGrid}>
          <motion.div 
            className={styles.projectCard}
            variants={fadeInUp}
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <div className={styles.projectHeader}>
              <h3 className={styles.projectTitle}>E-Commerce Platform</h3>
              <span className={styles.projectType}>Full Stack</span>
            </div>
            <p className={styles.projectDescription}>
              A modern e-commerce platform with real-time inventory management, secure payment integration, 
              and admin dashboard. Features include user authentication, product search, shopping cart, 
              and order tracking.
            </p>
            <div className={styles.projectTech}>
              <span className={styles.techTag}>React</span>
              <span className={styles.techTag}>Next.js</span>
              <span className={styles.techTag}>Node.js</span>
              <span className={styles.techTag}>MongoDB</span>
              <span className={styles.techTag}>Stripe API</span>
            </div>
            <div className={styles.projectLinks}>
              <motion.a 
                href="https://github.com/yourusername/project1"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.projectLink}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Code
              </motion.a>
              <motion.a 
                href="https://project1-demo.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.projectLink}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Live Demo
              </motion.a>
            </div>
          </motion.div>

          <motion.div 
            className={styles.projectCard}
            variants={fadeInUp}
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <div className={styles.projectHeader}>
              <h3 className={styles.projectTitle}>Task Management App</h3>
              <span className={styles.projectType}>Full Stack</span>
            </div>
            <p className={styles.projectDescription}>
              A collaborative task management application with real-time updates, drag-and-drop functionality, 
              team collaboration features, and progress tracking. Built with modern UI/UX principles.
            </p>
            <div className={styles.projectTech}>
              <span className={styles.techTag}>React</span>
              <span className={styles.techTag}>TypeScript</span>
              <span className={styles.techTag}>Express</span>
              <span className={styles.techTag}>PostgreSQL</span>
              <span className={styles.techTag}>Socket.io</span>
            </div>
            <div className={styles.projectLinks}>
              <motion.a 
                href="https://github.com/yourusername/project2"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.projectLink}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Code
              </motion.a>
              <motion.a 
                href="https://project2-demo.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.projectLink}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Live Demo
              </motion.a>
            </div>
          </motion.div>

          <motion.div 
            className={styles.projectCard}
            variants={fadeInUp}
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <div className={styles.projectHeader}>
              <h3 className={styles.projectTitle}>Weather Dashboard</h3>
              <span className={styles.projectType}>Frontend</span>
            </div>
            <p className={styles.projectDescription}>
              An interactive weather dashboard with location-based forecasts, beautiful data visualizations, 
              and responsive design. Integrates with multiple weather APIs and features dark mode support.
            </p>
            <div className={styles.projectTech}>
              <span className={styles.techTag}>React</span>
              <span className={styles.techTag}>Next.js</span>
              <span className={styles.techTag}>Chart.js</span>
              <span className={styles.techTag}>Weather API</span>
            </div>
            <div className={styles.projectLinks}>
              <motion.a 
                href="https://github.com/yourusername/project3"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.projectLink}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Code
              </motion.a>
              <motion.a 
                href="https://project3-demo.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.projectLink}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Live Demo
              </motion.a>
            </div>
          </motion.div>

          <motion.div 
            className={styles.projectCard}
            variants={fadeInUp}
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <div className={styles.projectHeader}>
              <h3 className={styles.projectTitle}>Social Media Analytics</h3>
              <span className={styles.projectType}>Full Stack</span>
            </div>
            <p className={styles.projectDescription}>
              A comprehensive analytics platform for social media insights with data visualization, 
              trend analysis, and automated reporting. Features real-time data processing and 
              customizable dashboards.
            </p>
            <div className={styles.projectTech}>
              <span className={styles.techTag}>Python</span>
              <span className={styles.techTag}>Django</span>
              <span className={styles.techTag}>React</span>
              <span className={styles.techTag}>PostgreSQL</span>
              <span className={styles.techTag}>D3.js</span>
            </div>
            <div className={styles.projectLinks}>
              <motion.a 
                href="https://github.com/yourusername/project4"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.projectLink}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Code
              </motion.a>
              <motion.a 
                href="https://project4-demo.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.projectLink}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Live Demo
              </motion.a>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section 
        className={styles.section}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        aria-labelledby="contact-heading"
      >
        <h2 id="contact-heading" className={styles.sectionTitle}>Contact</h2>
        <nav className={styles.contactInfo} aria-label="Contact links">
          <motion.a 
            href="mailto:2022.hainy.chughria@ves.ac.in"
            className={styles.contactLink}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
            aria-label="Send email"
          >
            2022.hainy.chughria@ves.ac.in
          </motion.a>
          <motion.a 
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.contactLink}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
            aria-label="Visit GitHub profile (opens in new tab)"
          >
            GitHub
          </motion.a>
          <motion.a 
            href="https://www.linkedin.com/in/hainy-chughria255/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.contactLink}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
            aria-label="Visit LinkedIn profile (opens in new tab)"
          >
            LinkedIn
          </motion.a>
        </nav>
      </motion.section>

      {/* Footer */}
      <motion.footer 
        className={styles.footer}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <p className={styles.footerText}>© 2024. Built with Next.js and ❤️</p>
      </motion.footer>
    </main>
  )
}

