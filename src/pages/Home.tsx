import { ArrowRight, Coffee, Heart, Users, Mail } from 'lucide-react';
import { useState, useRef } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import Button from '../components/Button';
import Section from '../components/Section';
import ScrollReveal from '../components/ScrollReveal';
import MainBanner from '../components/MainBanner';
import TestimonialCard from '../components/TestimonialCard';
import { testimonials } from '../data/siteData';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    try {
      const recaptchaToken = recaptchaRef.current?.getValue();

      if (!recaptchaToken) {
        setSubmitStatus({
          type: 'error',
          message: 'Please complete the reCAPTCHA verification.'
        });
        setIsSubmitting(false);
        return;
      }

      // Simulate API call (replace with actual newsletter signup endpoint)
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSubmitStatus({
        type: 'success',
        message: 'Thank you for subscribing! Check your email for exclusive offers.'
      });
      setEmail('');
      recaptchaRef.current?.reset();
    } catch (error) {
      console.error('Error submitting newsletter signup:', error);
      setSubmitStatus({
        type: 'error',
        message: 'An error occurred. Please try again later.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen">
      <MainBanner onNavigate={onNavigate} useVideo={true} />

      <Section background="dark-brown" animation="fade">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-50 mb-4">
            Why iCrave Café
          </h2>
          <p className="text-xl text-amber-100 max-w-2xl mx-auto">
            More than just coffee—it's an experience
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <ScrollReveal animation="slide-up" delay={100}>
            <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-500 text-stone-900 mb-6 transition-all duration-500 hover:scale-110 hover:rotate-12 hover:shadow-[0_0_30px_rgba(245,158,11,0.6)] animate-[pulse_3s_ease-in-out_infinite]">
              <Coffee className="h-8 w-8" />
            </div>
            <h3 className="text-2xl font-bold text-amber-50 mb-3">
              Exceptional Quality
            </h3>
            <p className="text-amber-100 leading-relaxed">
              We source only the finest beans and ingredients, ensuring every cup and bite
              meets our exacting standards. Our baristas are trained in the art and science
              of coffee preparation.
            </p>
            </div>
          </ScrollReveal>
          <ScrollReveal animation="slide-up" delay={200}>
            <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-500 text-stone-900 mb-6 transition-all duration-500 hover:scale-110 hover:rotate-12 hover:shadow-[0_0_30px_rgba(245,158,11,0.6)] animate-[pulse_3s_ease-in-out_infinite_0.5s]">
              <Heart className="h-8 w-8" />
            </div>
            <h3 className="text-2xl font-bold text-amber-50 mb-3">
              Warm Atmosphere
            </h3>
            <p className="text-amber-100 leading-relaxed">
              Step into a space designed for comfort and connection. Whether you're working,
              meeting friends, or simply taking a moment for yourself, iCrave feels like home.
            </p>
            </div>
          </ScrollReveal>
          <ScrollReveal animation="slide-up" delay={300}>
            <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-500 text-stone-900 mb-6 transition-all duration-500 hover:scale-110 hover:rotate-12 hover:shadow-[0_0_30px_rgba(245,158,11,0.6)] animate-[pulse_3s_ease-in-out_infinite_1s]">
              <Users className="h-8 w-8" />
            </div>
            <h3 className="text-2xl font-bold text-amber-50 mb-3">
              Community Focused
            </h3>
            <p className="text-amber-100 leading-relaxed">
              We're proud to be part of Leesville. From supporting local suppliers to hosting
              community events, we believe in giving back to the neighborhood we serve.
            </p>
            </div>
          </ScrollReveal>
        </div>
      </Section>

      <Section background="cream" animation="fade">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-6">
            Ready to Order?
          </h2>
          <p className="text-xl text-stone-600 max-w-2xl mx-auto mb-8">
            Skip the wait and order ahead for pickup. Your favorites are just a click away.
          </p>
          <Button variant="primary" size="lg" onClick={() => window.open('https://www.clover.com/online-ordering/icrave-cafe-batesburgleesville', '_blank')}>
            Order Now
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </Section>

      <Section
        background="dark-brown"
        backgroundImage="/front.jpg"
        overlayOpacity={0.75}
        animation="fade"
      >
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-50 mb-4">
            What Our Guests Say
          </h2>
          <p className="text-xl text-amber-100 max-w-2xl mx-auto">
            Don't just take our word for it—hear from our community
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal key={testimonial.id} animation="slide-up" delay={index * 150}>
              <TestimonialCard testimonial={testimonial} />
            </ScrollReveal>
          ))}
        </div>
      </Section>

      <Section background="cream" animation="fade">
        <div className="max-w-2xl mx-auto">
          <ScrollReveal animation="fade">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-500 text-stone-900 mb-6 transition-all duration-500 hover:scale-110">
                <Mail className="h-8 w-8" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-4">
                Stay Connected
              </h2>
              <p className="text-xl text-stone-600">
                Subscribe to our newsletter for exclusive offers, new menu items, and café updates
              </p>
            </div>

            <form onSubmit={handleNewsletterSubmit} className="space-y-6">
              {submitStatus.type && (
                <div
                  className={`p-4 rounded-lg ${
                    submitStatus.type === 'success'
                      ? 'bg-green-50 border border-green-200 text-green-800'
                      : 'bg-red-50 border border-red-200 text-red-800'
                  }`}
                >
                  <p className="font-medium text-center">{submitStatus.message}</p>
                </div>
              )}

              <div>
                <label htmlFor="newsletter-email" className="block text-sm font-semibold text-stone-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="newsletter-email"
                  name="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isSubmitting}
                  className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="your@email.com"
                />
              </div>

              <div className="flex justify-center">
                <ReCAPTCHA
                  ref={recaptchaRef}
                  sitekey={import.meta.env.VITE_RECAPTCHA_SITE_KEY || ''}
                  theme="light"
                />
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Subscribing...' : 'Subscribe to Newsletter'}
              </Button>

              <p className="text-xs text-stone-500 text-center">
                This site is protected by reCAPTCHA and the Google{' '}
                <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-amber-700 hover:underline">
                  Privacy Policy
                </a>{' '}
                and{' '}
                <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" className="text-amber-700 hover:underline">
                  Terms of Service
                </a>{' '}
                apply.
              </p>
            </form>
          </ScrollReveal>
        </div>
      </Section>

    </div>
  );
}
