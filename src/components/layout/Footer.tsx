"use client"

import type React from "react"
import { useState } from "react"
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube, ArrowRight, Send } from "lucide-react"
import Button from "../ui/Button"
import { cn } from "../../lib/utils"

const Footer: React.FC = () => {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle newsletter subscription
    setIsSubscribed(true)
    setEmail("")
    setTimeout(() => setIsSubscribed(false), 3000)
  }

  const footerLinks = {
    programs: [
      { name: "Coding Bootcamp", href: "#programs" },
      { name: "Tech Entrepreneurship", href: "#programs" },
      { name: "Digital Leadership", href: "#programs" },
      { name: "Tech Internship", href: "#programs" },
    ],
    company: [
      { name: "About Us", href: "#about" },
      { name: "Our Impact", href: "#impact" },
      { name: "Partnerships", href: "#partnerships" },
      { name: "Careers", href: "#careers" },
    ],
    resources: [
      { name: "Blog", href: "/blog" },
      { name: "Success Stories", href: "/stories" },
      { name: "Events", href: "/events" },
      { name: "Resources", href: "/resources" },
    ],
    support: [
      { name: "Contact Us", href: "#contact" },
      { name: "Help Center", href: "/help" },
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
    ],
  }

  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "https://facebook.com/twap", color: "hover:text-blue-500" },
    { name: "Twitter", icon: Twitter, href: "https://twitter.com/twap", color: "hover:text-sky-500" },
    { name: "Instagram", icon: Instagram, href: "https://instagram.com/twap", color: "hover:text-pink-500" },
    { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com/company/twap", color: "hover:text-blue-600" },
    { name: "YouTube", icon: Youtube, href: "https://youtube.com/twap", color: "hover:text-red-500" },
  ]

  const contactInfo = [
    { icon: Mail, text: "hello@twap.org", href: "mailto:hello@twap.org" },
    { icon: Phone, text: "+234 (0) 123 456 7890", href: "tel:+2341234567890" },
    { icon: MapPin, text: "Lagos, Nigeria", href: "#" },
  ]

  return (
    <footer className="bg-secondary text-white">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center max-w-3xl mx-auto">
            <h3 className="text-3xl font-bold mb-4">Stay Connected</h3>
            <p className="text-white/80 mb-8 text-pretty">
              Get the latest updates on programs, success stories, and opportunities to make an impact in Africa's tech
              ecosystem.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/60 focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
              <Button
                type="submit"
                variant="primary"
                size="md"
                className={cn("group", isSubscribed && "bg-green-500 hover:bg-green-600")}
              >
                {isSubscribed ? (
                  "Subscribed!"
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform duration-200" />
                    Subscribe
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                <span className="text-secondary font-bold text-2xl">T</span>
              </div>
              <div>
                <div className="font-bold text-2xl">TWAP</div>
                <div className="text-sm text-primary">Techie With A Purpose</div>
              </div>
            </div>
            <p className="text-white/80 mb-6 text-pretty leading-relaxed">
              Empowering African youth with cutting-edge technology skills and purposeful leadership to drive
              sustainable innovation across the continent.
            </p>
            <div className="space-y-3">
              {contactInfo.map((contact, index) => {
                const Icon = contact.icon
                return (
                  <a
                    key={index}
                    href={contact.href}
                    className="flex items-center space-x-3 text-white/80 hover:text-primary transition-colors duration-200"
                  >
                    <Icon className="w-5 h-5" />
                    <span>{contact.text}</span>
                  </a>
                )
              })}
            </div>
          </div>

          {/* Links Sections */}
          <div className="lg:col-span-4 grid md:grid-cols-4 gap-8">
            <div>
              <h4 className="font-bold text-lg mb-4 text-primary">Programs</h4>
              <ul className="space-y-3">
                {footerLinks.programs.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-white/80 hover:text-white transition-colors duration-200 flex items-center group"
                    >
                      {link.name}
                      <ArrowRight className="w-4 h-4 ml-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4 text-primary">Company</h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-white/80 hover:text-white transition-colors duration-200 flex items-center group"
                    >
                      {link.name}
                      <ArrowRight className="w-4 h-4 ml-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4 text-primary">Resources</h4>
              <ul className="space-y-3">
                {footerLinks.resources.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-white/80 hover:text-white transition-colors duration-200 flex items-center group"
                    >
                      {link.name}
                      <ArrowRight className="w-4 h-4 ml-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4 text-primary">Support</h4>
              <ul className="space-y-3">
                {footerLinks.support.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-white/80 hover:text-white transition-colors duration-200 flex items-center group"
                    >
                      {link.name}
                      <ArrowRight className="w-4 h-4 ml-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-white/60 text-sm">© 2025 Techie With A Purpose (TWAP). All rights reserved.</div>
            <div className="flex space-x-6">
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "text-white/60 transition-colors duration-200 hover:scale-110 transform",
                      social.color,
                    )}
                  >
                    <Icon className="w-6 h-6" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
