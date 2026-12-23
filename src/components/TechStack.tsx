import { useState } from 'react'
import AiWorkflow from './AiWorkflow'
import MobileCarousel from './MobileCarousel'
import { 
  SiLaravel, 
  SiExpress, 
  SiNodedotjs, 
  SiReact, 
  SiVuedotjs, 
  SiHtml5, 
  SiCss3, 
  SiBootstrap, 
  SiTailwindcss,
  SiPhp,
  SiPython,
  SiMysql,
  SiMongodb,
  SiPostgresql,
  SiSupabase,
  SiJson,
  SiSelenium,
  SiGithub,
  SiGitlab,
  SiSourcetree,
  SiGit
} from 'react-icons/si'
import { FaCode, FaSpider, FaServer, FaJava } from 'react-icons/fa'

function TechStack() {
  const [flippedIndex, setFlippedIndex] = useState<number | null>(null)
  const techCategories = [
    {
      title: "Backend Development",
      icon: FaServer,
      iconColor: "#0078D4",
      skills: [
        { name: "Laravel", level: "Proficient", icon: SiLaravel, color: "#FF2D20" },
        { name: "Express.js", level: "Working Knowledge", icon: SiExpress, color: "currentColor" },
        { name: "Node.js", level: "Working Knowledge", icon: SiNodedotjs, color: "#339933" },
        { name: "Supabase", level: "Working Knowledge", icon: SiSupabase, color: "#3ECF8E" },
        { name: "RESTful APIs", level: "Experienced", icon: FaServer, color: "#0078D4" }
      ]
    },
    {
      title: "Frontend Development",
      icon: SiReact,
      iconColor: "#61DAFB",
      skills: [
        { name: "React", level: "Knowledge", icon: SiReact, color: "#61DAFB" },
        { name: "Vue.js", level: "Knowledge", icon: SiVuedotjs, color: "#4FC08D" },
        { name: "HTML", level: "Skilled", icon: SiHtml5, color: "#E34F26" },
        { name: "CSS", level: "Skilled", icon: SiCss3, color: "#1572B6" },
        { name: "Bootstrap", level: "Skilled", icon: SiBootstrap, color: "#7952B3" },
        { name: "Tailwind CSS", level: "Skilled", icon: SiTailwindcss, color: "#06B6D4" }
      ]
    },
    {
      title: "Programming Languages",
      icon: FaCode,
      iconColor: "#007396",
      skills: [
        { name: "Java", level: "Knowledge", icon: FaJava, color: "#007396" },
        { name: "PHP", level: "Knowledge", icon: SiPhp, color: "#777BB4" },
        { name: "Python", level: "Knowledge", icon: SiPython, color: "#3776AB" }
      ]
    },
    {
      title: "Database Management",
      icon: SiMysql,
      iconColor: "#4479A1",
      skills: [
        { name: "MySQL", level: "Proficient", icon: SiMysql, color: "#4479A1" },
        { name: "MongoDB", level: "Proficient", icon: SiMongodb, color: "#47A248" },
        { name: "PostgreSQL", level: "Proficient", icon: SiPostgresql, color: "#4169E1" },
        { name: "Supabase Database", level: "Working Knowledge", icon: SiSupabase, color: "#3ECF8E" },
        { name: "JSON", level: "Proficient", icon: SiJson, color: "currentColor" }
      ]
    },
    {
      title: "Web Scraping & Tools",
      icon: FaSpider,
      iconColor: "#43B02A",
      skills: [
        { name: "Selenium", level: "Knowledge", icon: SiSelenium, color: "#43B02A" },
        { name: "BeautifulSoup", level: "Knowledge", icon: FaSpider, color: "#FF6B6B" },
        { name: "Scrapy", level: "Knowledge", icon: FaSpider, color: "#60A839" },
        { name: "Undetected-Chromedriver", level: "Knowledge", icon: FaCode, color: "#4285F4" },
        { name: "Requests", level: "Knowledge", icon: FaCode, color: "#2C8EBB" }
      ]
    },
    {
      title: "Version Control",
      icon: SiGit,
      iconColor: "#F05032",
      skills: [
        { name: "GitHub", level: "Proficient", icon: SiGithub, color: "currentColor" },
        { name: "GitLab", level: "Proficient", icon: SiGitlab, color: "#FC6D26" },
        { name: "Sourcetree", level: "Proficient", icon: SiSourcetree, color: "#0052CC" }
      ]
    }
  ]

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Proficient":
        return "bg-green-100 text-green-800 border-green-200 dark:bg-green-900 dark:text-green-200 dark:border-green-700"
      case "Experienced":
        return "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900 dark:text-blue-200 dark:border-blue-700"
      case "Working Knowledge":
        return "bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900 dark:text-yellow-200 dark:border-yellow-700"
      case "Skilled":
        return "bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900 dark:text-purple-200 dark:border-purple-700"
      case "Knowledge":
        return "bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:border-gray-600"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:border-gray-600"
    }
  }

  return (
    <section id="tech-stack" className="section-shell py-24">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center">
          <span className="section-kicker">Technical Toolkit</span>
          <h2 className="section-title">Tech Stack</h2>
          <p className="section-subtitle mt-4">
            Here are the technologies and tools I work with, organized by category.
          </p>
        </div>
        
        <MobileCarousel className="mt-12">
          {techCategories.map((category, categoryIndex) => {
            const CategoryIcon = category.icon
            const isFlipped = flippedIndex === categoryIndex

            return (
              <div key={categoryIndex} className={`flip-card ${isFlipped ? 'flipped' : ''}`}>
                <div className="flip-card-inner">
                  {/* Front */}
                  <h3 className="flip-card-front">
                    <button
                      type="button"
                      aria-expanded={isFlipped}
                      onClick={() => setFlippedIndex(isFlipped ? null : categoryIndex)}
                      className="surface-card flex h-full w-full cursor-pointer flex-col items-center justify-center gap-3 p-6 text-center text-xl font-semibold text-gray-800 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl focus-visible:outline-none dark:text-gray-100"
                    >
                      <CategoryIcon className="w-16 h-16 mb-3" style={{ color: category.iconColor }} />
                      {category.title}
                    </button>
                  </h3>

                  {/* Back */}
                  <div
                    className="flip-card-back surface-card p-6 cursor-pointer"
                    aria-hidden={!isFlipped}
                    onClick={() => setFlippedIndex(null)}
                  >
                    <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100 border-b border-gray-200 dark:border-gray-700 pb-2">
                      {category.title} Details
                    </h3>
                    <div className="space-y-3">
                      {category.skills.map((skill, skillIndex) => {
                        const Icon = skill.icon
                        return (
                          <div key={skillIndex} className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <Icon className="text-2xl shrink-0" style={{ color: skill.color }} />
                              <span className="text-gray-700 dark:text-gray-300 font-medium">{skill.name}</span>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getLevelColor(skill.level)}`}>
                              {skill.level}
                            </span>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </MobileCarousel>

        <AiWorkflow />

        {/* Additional Skills Section */}
        <div className="surface-card mt-16 p-8">
          <h3 className="text-2xl font-semibold mb-6 text-gray-800 dark:text-gray-100 text-center">Additional Capabilities</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center shrink-0 mt-1">
                  <svg className="w-4 h-4 text-blue-600 dark:text-blue-300" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-gray-100">System Analysis</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Capable of interpreting complex systems and debugging efficiently</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center shrink-0 mt-1">
                  <svg className="w-4 h-4 text-blue-600 dark:text-blue-300" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-gray-100">Quick Learning</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Capable of quickly learning and adapting to new technologies</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center shrink-0 mt-1">
                  <svg className="w-4 h-4 text-blue-600 dark:text-blue-300" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-gray-100">Collaboration</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Capable of collaborating and providing insights on system implementation</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center shrink-0 mt-1">
                  <svg className="w-4 h-4 text-blue-600 dark:text-blue-300" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-gray-100">Responsive Design</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Skilled in creating responsive and modern web designs</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TechStack
