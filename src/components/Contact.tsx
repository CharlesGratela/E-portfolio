import { useState } from 'react'
import type { FormEvent } from 'react'

const contactEmail = 'charlesgratela247@gmail.com';

const outlineButtonClass = 'focus-ring inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 font-semibold text-slate-700 hover:-translate-y-0.5 hover:border-sky-200 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-800 dark:hover:text-sky-300'

type CopyStatus = 'idle' | 'copied' | 'failed'

const messageCopyLabels: Record<CopyStatus, string> = {
  idle: 'Copy Message',
  copied: 'Message Copied',
  failed: 'Could Not Copy',
}

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle')
  const [messageCopyStatus, setMessageCopyStatus] = useState<CopyStatus>('idle')
  const [isDraftOpened, setIsDraftOpened] = useState(false)

  const emailBody = `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()

    // Create mailto link with form data
    const mailtoLink = `mailto:${contactEmail}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(emailBody)}`

    // Open default email client. The form stays filled in because nothing is sent yet,
    // and a visitor without an email app would otherwise lose their message.
    window.location.href = mailtoLink
    setIsDraftOpened(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const copyText = async (text: string, setStatus: (status: CopyStatus) => void) => {
    try {
      await navigator.clipboard.writeText(text)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }

    window.setTimeout(() => {
      setStatus('idle')
    }, 2500)
  }

  return (
    <section id="contact" className="section-shell py-24">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center">
          <span className="section-kicker">Contact</span>
          <h2 className="section-title">Let&apos;s Build Something Useful</h2>
          <p className="section-subtitle mt-4">
            I&apos;m always interested in new opportunities, collaborative work, and practical product ideas worth building well.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 mt-12">
          <div className="surface-card space-y-8 p-8">
            <div>
              <h3 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Let&apos;s Connect</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Whether you have a project in mind or just want to chat about 
                technology, I'd love to hear from you!
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href={`mailto:${contactEmail}`} className="btn btn-primary">
                  Email Me Directly
                </a>
                <button type="button" onClick={() => copyText(contactEmail, setCopyStatus)} className={outlineButtonClass}>
                  Copy Email
                </button>
              </div>
              {copyStatus !== 'idle' && (
                <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                  {copyStatus === 'copied' ? 'Email copied to clipboard.' : `Could not copy automatically. Use ${contactEmail}.`}
                </p>
              )}
            </div>
            
            <div className="space-y-4">
              <a 
                href="https://www.linkedin.com/in/charles-gratela-507611349/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="focus-ring flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 text-gray-700 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:text-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-gray-300 dark:hover:text-blue-400"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-blue-600 dark:text-blue-400">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                <span className="font-medium">LinkedIn</span>
              </a>
              
              <a 
                href="https://github.com/CharlesGratela" 
                target="_blank" 
                rel="noopener noreferrer"
                className="focus-ring flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 text-gray-700 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:text-gray-900 dark:border-slate-700 dark:bg-slate-800 dark:text-gray-300 dark:hover:text-white"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-gray-900 dark:text-gray-100">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                <span className="font-medium">GitHub</span>
              </a>
              
              <a 
                href="https://www.facebook.com/dckolokoy23/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="focus-ring flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 text-gray-700 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:text-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-gray-300 dark:hover:text-blue-400"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-blue-600 dark:text-blue-400">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                <span className="font-medium">Facebook</span>
              </a>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
                <span className="wrap-anywhere">{contactEmail}</span>
              </div>
              
              <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
                <span>Manila, Philippines</span>
              </div>
            </div>
          </div>
          
          <div className="surface-card p-8">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="contact-name" className="sr-only">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name" 
                  required 
                  className="focus-ring w-full rounded-2xl border-2 border-gray-200 px-4 py-3 transition-colors focus:border-primary-600 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-white"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="sr-only">Your Email</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email" 
                  required 
                  className="focus-ring w-full rounded-2xl border-2 border-gray-200 px-4 py-3 transition-colors focus:border-primary-600 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-white"
                />
              </div>
              <div>
                <label htmlFor="contact-subject" className="sr-only">Subject</label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Subject" 
                  required 
                  className="focus-ring w-full rounded-2xl border-2 border-gray-200 px-4 py-3 transition-colors focus:border-primary-600 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-white"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="sr-only">Your Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message" 
                  rows={5} 
                  required 
                  className="focus-ring w-full resize-vertical rounded-2xl border-2 border-gray-200 px-4 py-3 transition-colors focus:border-primary-600 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-white"
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary w-full">Send Message</button>
              <p role="status" className="text-sm wrap-anywhere text-gray-600 dark:text-gray-400">
                {isDraftOpened
                  ? `Your email app should now be open. If it isn't, copy your message and send it to ${contactEmail}.`
                  : 'This opens your email app with your message ready to send.'}
              </p>
              {isDraftOpened && (
                <button
                  type="button"
                  onClick={() => copyText(`Subject: ${formData.subject}\n${emailBody}`, setMessageCopyStatus)}
                  className={outlineButtonClass}
                >
                  {messageCopyLabels[messageCopyStatus]}
                </button>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
