'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useInView } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  CheckCircle, 
  Users, 
  Code, 
  Smartphone, 
  Globe,
  ArrowRight,
  Star,
  MessageSquare,
  Calendar,
  Camera,
  Video,
  Palette,
  Share2,
  Film,
  Zap,
  Award,
  TrendingUp,
  ChevronRight,
  Menu,
  X,
  Briefcase,
  Target,
  Lightbulb,
  Rocket,
  Shield,
  Cpu,
  Database,
  Wrench,
  Instagram
} from 'lucide-react'
import { toast } from '@/hooks/use-toast'

export default function Home() {
  const [clients, setClients] = useState([])
  const [reviews, setReviews] = useState([])
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [bookingForm, setBookingForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    message: ''
  })
  const [reviewForm, setReviewForm] = useState({
    name: '',
    email: '',
    rating: 5,
    comment: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const { scrollY } = useScroll()
  const heroRef = useRef(null)
  const statsRef = useRef(null)
  const servicesRef = useRef(null)
  const clientsRef = useRef(null)
  const reviewsRef = useRef(null)
  const contactRef = useRef(null)

  const heroInView = useInView(heroRef, { once: true })
  const statsInView = useInView(statsRef, { once: true })
  const servicesInView = useInView(servicesRef, { once: true })
  const clientsInView = useInView(clientsRef, { once: true })
  const reviewsInView = useInView(reviewsRef, { once: true })
  const contactInView = useInView(contactRef, { once: true })

  const heroY = useTransform(scrollY, [0, 500], [0, 150])
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0])

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    fetchClients()
    fetchReviews()
  }, [])

  const fetchClients = async () => {
    try {
      const response = await fetch('/api/clients')
      if (response.ok) {
        const data = await response.json()
        setClients(data.filter(client => client.isActive))
      }
    } catch (error) {
      console.error('Failed to fetch clients:', error)
    }
  }

  const fetchReviews = async () => {
    try {
      const response = await fetch('/api/reviews')
      if (response.ok) {
        const data = await response.json()
        setReviews(data)
      }
    } catch (error) {
      console.error('Failed to fetch reviews:', error)
    }
  }

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contactForm),
      })

      if (response.ok) {
        toast({
          title: "Message sent successfully!",
          description: "We'll get back to you soon.",
        })
        setContactForm({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        })
      } else {
        throw new Error('Failed to send message')
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingForm),
      })

      if (response.ok) {
        toast({
          title: "Booking request sent!",
          description: "We'll contact you to confirm your appointment.",
        })
        setBookingForm({
          name: '',
          email: '',
          phone: '',
          service: '',
          date: '',
          message: ''
        })
      } else {
        throw new Error('Failed to send booking request')
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send booking request. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(reviewForm),
      })

      if (response.ok) {
        toast({
          title: "Review submitted successfully!",
          description: "Your review will be visible after approval.",
        })
        setReviewForm({
          name: '',
          email: '',
          rating: 5,
          comment: ''
        })
      } else {
        throw new Error('Failed to submit review')
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit review. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const services = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Web Development",
      description: "Custom websites and web applications built with cutting-edge technologies",
      features: ["Responsive Design", "E-commerce Solutions", "CMS Development", "API Integration"],
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Mobile Apps",
      description: "Native and cross-platform mobile applications for iOS and Android",
      features: ["iOS Development", "Android Development", "React Native", "Flutter Apps"],
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Graphic Design",
      description: "Creative visual designs including logos, branding, and marketing materials",
      features: ["Logo Design", "Brand Identity", "Marketing Materials", "UI/UX Design"],
      gradient: "from-orange-500 to-red-500"
    },
    {
      icon: <Film className="w-8 h-8" />,
      title: "Motion Graphics",
      description: "Animated graphics and visual effects for videos and digital content",
      features: ["2D Animation", "3D Animation", "Visual Effects", "Logo Animation"],
      gradient: "from-green-500 to-teal-500"
    },
    {
      icon: <Video className="w-8 h-8" />,
      title: "Videography",
      description: "Professional video production and editing services",
      features: ["Video Production", "Video Editing", "Color Grading", "Post Production"],
      gradient: "from-indigo-500 to-purple-500"
    },
    {
      icon: <Camera className="w-8 h-8" />,
      title: "Photography",
      description: "Professional photography services for events, products, and commercial needs",
      features: ["Product Photography", "Event Photography", "Portrait Photography", "Commercial Photography"],
      gradient: "from-pink-500 to-rose-500"
    },
    {
      icon: <Share2 className="w-8 h-8" />,
      title: "Social Media Management",
      description: "Complete social media strategy, content creation, and account management",
      features: ["Content Strategy", "Account Management", "Social Media Marketing", "Analytics"],
      gradient: "from-yellow-500 to-orange-500"
    }
  ]

  const stats = [
    { number: 15, label: "Projects Completed", icon: <CheckCircle className="w-6 h-6" /> },
    { number: 7, label: "Happy Clients", icon: <Users className="w-6 h-6" /> },
    { number: 8, label: "Team Members", icon: <Award className="w-6 h-6" /> },
    { number: 3, label: "Years Experience", icon: <TrendingUp className="w-6 h-6" /> }
  ]

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Navigation */}
      <motion.nav 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm' : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <motion.div 
            className="flex items-center space-x-3"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <img 
              src="/rengin-tech-logo.png" 
              alt="Rengin Tech" 
              className="w-10 h-10 object-contain"
            />
            <span className="font-bold text-xl text-gray-900">Rengin Tech</span>
          </motion.div>
          
          <div className="hidden md:flex items-center space-x-8">
            {['about', 'services', 'clients', 'reviews', 'contact'].map((section) => (
              <motion.button
                key={section}
                onClick={() => scrollToSection(section)}
                className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors capitalize"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {section === 'about' ? 'About Us' : section === 'clients' ? 'Our Clients' : section === 'reviews' ? 'Reviews' : section.charAt(0).toUpperCase() + section.slice(1)}
              </motion.button>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                onClick={() => window.location.href = '/admin'}
                variant="outline"
                size="sm"
                className="hidden md:flex border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                Admin
              </Button>
            </motion.div>
            
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden text-gray-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-gray-200"
            >
              <div className="container mx-auto px-4 py-4 space-y-2">
                {['about', 'services', 'clients', 'reviews', 'contact'].map((section) => (
                  <button
                    key={section}
                    onClick={() => scrollToSection(section)}
                    className="block w-full text-left py-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors capitalize"
                  >
                    {section === 'about' ? 'About Us' : section === 'clients' ? 'Our Clients' : section === 'reviews' ? 'Reviews' : section.charAt(0).toUpperCase() + section.slice(1)}
                  </button>
                ))}
                <Button 
                  onClick={() => window.location.href = '/admin'}
                  variant="outline"
                  size="sm"
                  className="w-full mt-2 border-gray-300 text-gray-700 hover:bg-gray-50"
                >
                  Admin
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 to-white">
        {/* Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-100 rounded-full filter blur-3xl opacity-30 animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-100 rounded-full filter blur-3xl opacity-30 animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-100 rounded-full filter blur-3xl opacity-30 animate-pulse delay-500" />
        </div>

        <motion.div 
          className="container mx-auto px-4 py-20 text-center relative z-10"
          style={{ y: heroY, opacity: heroOpacity }}
        >
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Badge variant="outline" className="mb-6 text-sm px-4 py-2 rounded-full border-blue-200 text-blue-700 bg-blue-50">
              <Zap className="w-4 h-4 mr-2" />
              Welcome to Rengin Tech
            </Badge>
          </motion.div>

          <motion.h1 
            className="text-5xl md:text-7xl font-bold mb-6 text-gray-900 leading-tight"
            initial={{ opacity: 0, y: 50 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Transforming Ideas Into
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Digital Reality</span>
          </motion.h1>

          <motion.p 
            className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 50 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            We are a leading technology agency specializing in innovative digital solutions that help businesses thrive in the modern world.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 50 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button size="lg" className="px-8 py-6 text-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0" onClick={() => scrollToSection('contact')}>
                Get Started <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button size="lg" variant="outline" className="px-8 py-6 text-lg border-gray-300 text-gray-700 hover:bg-gray-50" onClick={() => scrollToSection('services')}>
                Our Services
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronRight className="w-6 h-6 text-gray-400 rotate-90" />
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            initial={{ opacity: 0, y: 50 }}
            animate={statsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 50 }}
                animate={statsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-blue-100 rounded-full text-blue-600">
                    {stat.icon}
                  </div>
                </div>
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  {stat.number}+
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section ref={servicesRef} id="services" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            className="max-w-6xl mx-auto text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={servicesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <Badge variant="outline" className="mb-4 border-blue-200 text-blue-700 bg-blue-50">Services</Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900">Our Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              We offer comprehensive digital solutions to help your business grow and succeed in the digital age.
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            initial={{ opacity: 0, y: 50 }}
            animate={servicesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                animate={servicesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
                  <CardContent className="p-6">
                    <div className={`w-16 h-16 rounded-lg bg-gradient-to-r ${service.gradient} flex items-center justify-center text-white mb-4`}>
                      {service.icon}
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-gray-900">{service.title}</h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <div className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center text-sm text-gray-600">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Clients Section */}
      <section ref={clientsRef} id="clients" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div 
            className="max-w-6xl mx-auto text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={clientsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <Badge variant="outline" className="mb-4 border-blue-200 text-blue-700 bg-blue-50">Our Clients</Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900">Trusted by Leading Brands</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              We are proud to work with some of the most innovative companies in the industry.
            </p>
          </motion.div>

          {clients.length > 0 ? (
            <motion.div 
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-8"
              initial={{ opacity: 0, y: 50 }}
              animate={clientsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              {clients.map((client: any, index) => (
                <motion.div
                  key={client.id}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={clientsInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -8 }}
                  className="text-center group"
                >
                  <Card className="flex flex-col items-center justify-center p-8 border-0 shadow-xl hover:shadow-2xl transition-all duration-500 h-44 bg-white/90 backdrop-blur-sm group-hover:bg-gradient-to-br group-hover:from-white group-hover:to-purple-50">
                    <motion.div 
                      className="w-24 h-24 flex items-center justify-center mb-4 rounded-2xl bg-white p-3 shadow-md group-hover:shadow-xl transition-all duration-300 border border-slate-100"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <img 
                        src={client.logo} 
                        alt={client.name}
                        className="max-w-full max-h-18 object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                      />
                    </motion.div>
                    <p className="text-sm font-bold text-slate-700 group-hover:text-purple-600 transition-colors duration-300 text-center leading-tight">
                      {client.name}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              className="text-center py-12"
              initial={{ opacity: 0 }}
              animate={clientsInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8 }}
            >
              <p className="text-gray-600">No clients to display yet. Check back soon!</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Reviews Section */}
      <section ref={reviewsRef} id="reviews" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            className="max-w-6xl mx-auto text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={reviewsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <Badge variant="outline" className="mb-4 border-blue-200 text-blue-700 bg-blue-50">Reviews</Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900">What Our Clients Say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Don't just take our word for it. Here's what our valued clients have to say about working with us.
            </p>
          </motion.div>

          {reviews.length > 0 ? (
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              initial={{ opacity: 0, y: 50 }}
              animate={reviewsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              {reviews.map((review: any, index) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={reviewsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
                    <CardContent className="p-6">
                      <div className="flex items-center mb-4">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-5 h-5 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                          />
                        ))}
                      </div>
                      <p className="text-gray-700 mb-4 italic">"{review.comment}"</p>
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold mr-3">
                          {review.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{review.name}</p>
                          <p className="text-sm text-gray-600">{review.email}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              className="text-center py-12"
              initial={{ opacity: 0 }}
              animate={reviewsInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8 }}
            >
              <p className="text-gray-600">No reviews yet. Be the first to share your experience!</p>
            </motion.div>
          )}

          {/* Review Form */}
          <motion.div 
            className="max-w-2xl mx-auto mt-16"
            initial={{ opacity: 0, y: 50 }}
            animate={reviewsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Card className="border-0 shadow-lg bg-gray-50">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-gray-900">Leave a Review</h3>
                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="review-name" className="text-gray-700">Name</Label>
                      <Input
                        id="review-name"
                        value={reviewForm.name}
                        onChange={(e) => setReviewForm({...reviewForm, name: e.target.value})}
                        required
                        className="border-gray-300"
                      />
                    </div>
                    <div>
                      <Label htmlFor="review-email" className="text-gray-700">Email</Label>
                      <Input
                        id="review-email"
                        type="email"
                        value={reviewForm.email}
                        onChange={(e) => setReviewForm({...reviewForm, email: e.target.value})}
                        required
                        className="border-gray-300"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="review-rating" className="text-gray-700">Rating</Label>
                    <div className="flex items-center space-x-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewForm({...reviewForm, rating: star})}
                          className="focus:outline-none"
                        >
                          <Star
                            className={`w-8 h-8 transition-colors ${
                              star <= reviewForm.rating ? 'text-yellow-400 fill-current' : 'text-gray-300 hover:text-yellow-200'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="review-comment" className="text-gray-700">Comment</Label>
                    <Textarea
                      id="review-comment"
                      value={reviewForm.comment}
                      onChange={(e) => setReviewForm({...reviewForm, comment: e.target.value})}
                      required
                      rows={4}
                      className="border-gray-300"
                    />
                  </div>
                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0"
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Review'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section ref={contactRef} id="contact" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div 
            className="max-w-6xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={contactInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="text-center mb-16">
              <Badge variant="outline" className="mb-4 border-blue-200 text-blue-700 bg-blue-50">Contact</Badge>
              <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900">Get In Touch</h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                Ready to start your next project? We'd love to hear from you.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <Card className="border-0 shadow-lg bg-white h-full">
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold mb-6 text-gray-900">Send us a message</h3>
                    <form onSubmit={handleContactSubmit} className="space-y-4">
                      <div>
                        <Label htmlFor="contact-name" className="text-gray-700">Name</Label>
                        <Input
                          id="contact-name"
                          value={contactForm.name}
                          onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                          required
                          className="border-gray-300"
                        />
                      </div>
                      <div>
                        <Label htmlFor="contact-email" className="text-gray-700">Email</Label>
                        <Input
                          id="contact-email"
                          type="email"
                          value={contactForm.email}
                          onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                          required
                          className="border-gray-300"
                        />
                      </div>
                      <div>
                        <Label htmlFor="contact-phone" className="text-gray-700">Phone</Label>
                        <Input
                          id="contact-phone"
                          value={contactForm.phone}
                          onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                          className="border-gray-300"
                        />
                      </div>
                      <div>
                        <Label htmlFor="contact-subject" className="text-gray-700">Subject</Label>
                        <Input
                          id="contact-subject"
                          value={contactForm.subject}
                          onChange={(e) => setContactForm({...contactForm, subject: e.target.value})}
                          required
                          className="border-gray-300"
                        />
                      </div>
                      <div>
                        <Label htmlFor="contact-message" className="text-gray-700">Message</Label>
                        <Textarea
                          id="contact-message"
                          value={contactForm.message}
                          onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                          required
                          rows={4}
                          className="border-gray-300"
                        />
                      </div>
                      <Button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0"
                      >
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-8">
                <Card className="border-0 shadow-lg bg-white">
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold mb-6 text-gray-900">Contact Information</h3>
                    <div className="space-y-4">
                      <div className="flex items-center">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mr-4">
                          <Phone className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">Phone</p>
                          <p className="text-gray-600">+964 750 000 0000</p>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mr-4">
                          <Mail className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">Email</p>
                          <p className="text-gray-600">rengintech@gmail.com</p>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mr-4">
                          <MapPin className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">Address</p>
                          <p className="text-gray-600">Erbil, Iraq</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold mb-4">Ready to get started?</h3>
                    <p className="mb-6">Let's discuss your project and see how we can help bring your ideas to life.</p>
                    <Button 
                      size="lg" 
                      variant="secondary"
                      className="bg-white text-gray-900 hover:bg-gray-100"
                      onClick={() => window.location.href = 'mailto:rengintech@gmail.com'}
                    >
                      <Mail className="w-5 h-5 mr-2" />
                      Email Us
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <img 
                  src="/rengin-tech-logo.png" 
                  alt="Rengin Tech" 
                  className="w-8 h-8 object-contain"
                />
                <span className="font-bold text-lg">Rengin Tech</span>
              </div>
              <p className="text-gray-400">
                Transforming ideas into digital reality through innovative technology solutions.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Web Development</li>
                <li>Mobile Apps</li>
                <li>Graphic Design</li>
                <li>Motion Graphics</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li>About Us</li>
                <li>Our Clients</li>
                <li>Reviews</li>
                <li>Contact</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <div className="flex space-x-4">
                <motion.a
                  href="https://instagram.com/rengintech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white hover:from-purple-600 hover:to-pink-600 transition-all duration-300"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Instagram className="w-5 h-5" />
                </motion.a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Rengin Tech. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}