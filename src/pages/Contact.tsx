import { useState, useRef } from 'react';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from 'lucide-react';
import ReCAPTCHA from 'react-google-recaptcha';
import Section from '../components/Section';
import Card from '../components/Card';
import Button from '../components/Button';
import { locationInfo } from '../data/siteData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    try {
      const recaptchaToken = await recaptchaRef.current?.executeAsync();

      if (!recaptchaToken) {
        setSubmitStatus({
          type: 'error',
          message: 'Please complete the reCAPTCHA verification.'
        });
        setIsSubmitting(false);
        return;
      }

      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/submit-contact-form`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({
            ...formData,
            recaptchaToken,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setSubmitStatus({
          type: 'success',
          message: data.message || 'Thank you for your message! We\'ll get back to you soon.'
        });
        setFormData({ name: '', email: '', message: '' });
        recaptchaRef.current?.reset();
      } else {
        setSubmitStatus({
          type: 'error',
          message: data.error || 'Failed to send message. Please try again.'
        });
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus({
        type: 'error',
        message: 'An unexpected error occurred. Please try again later.'
      });
    } finally {
      setIsSubmitting(false);
      recaptchaRef.current?.reset();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen">
      <Section background="white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-8">
              Get In Touch
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              {submitStatus.type && (
                <div
                  className={`p-4 rounded-lg ${
                    submitStatus.type === 'success'
                      ? 'bg-green-50 border border-green-200 text-green-800'
                      : 'bg-red-50 border border-red-200 text-red-800'
                  }`}
                >
                  <p className="font-medium">{submitStatus.message}</p>
                </div>
              )}

              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-stone-700 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-stone-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-stone-700 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  rows={5}
                  className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent transition-all resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="How can we help you?"
                />
              </div>

              <ReCAPTCHA
                ref={recaptchaRef}
                size="invisible"
                sitekey={import.meta.env.VITE_RECAPTCHA_SITE_KEY || ''}
              />

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          </div>

          <div className="space-y-6">
            <Card>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-amber-700" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-stone-900 mb-2">Location</h3>
                  <p className="text-stone-600">
                    {locationInfo.address}<br />
                    {locationInfo.city}, {locationInfo.state} {locationInfo.zip}
                  </p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      `${locationInfo.address}, ${locationInfo.city}, ${locationInfo.state} ${locationInfo.zip}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-3 text-amber-700 hover:text-amber-800 font-medium transition-colors"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center">
                    <Clock className="h-6 w-6 text-amber-700" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-stone-900 mb-3">Hours</h3>
                  <div className="space-y-2">
                    {Object.entries(locationInfo.hours).map(([day, hours]) => (
                      <div key={day} className="flex justify-between text-stone-600">
                        <span className="font-medium text-stone-900">{day}</span>
                        <span>{hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center">
                    <Phone className="h-6 w-6 text-amber-700" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-stone-900 mb-2">Phone</h3>
                  <a
                    href={`tel:${locationInfo.phone}`}
                    className="text-stone-600 hover:text-amber-700 transition-colors"
                  >
                    {locationInfo.phone}
                  </a>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center">
                    <Mail className="h-6 w-6 text-amber-700" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-stone-900 mb-2">Email</h3>
                  <a
                    href={`mailto:${locationInfo.email}`}
                    className="text-stone-600 hover:text-amber-700 transition-colors"
                  >
                    {locationInfo.email}
                  </a>
                </div>
              </div>
            </Card>

            <Card>
              <h3 className="text-xl font-semibold text-stone-900 mb-4">Follow Us</h3>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="flex items-center justify-center w-12 h-12 rounded-full bg-amber-100 text-amber-700 hover:bg-amber-700 hover:text-white transition-all"
                  aria-label="Facebook"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="flex items-center justify-center w-12 h-12 rounded-full bg-amber-100 text-amber-700 hover:bg-amber-700 hover:text-white transition-all"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="flex items-center justify-center w-12 h-12 rounded-full bg-amber-100 text-amber-700 hover:bg-amber-700 hover:text-white transition-all"
                  aria-label="Twitter"
                >
                  <Twitter className="h-5 w-5" />
                </a>
              </div>
            </Card>
          </div>
        </div>
      </Section>

      <Section background="light" padding="md">
        <div className="bg-stone-300 rounded-lg h-96 flex items-center justify-center">
          <div className="text-center px-4">
            <MapPin className="h-12 w-12 text-stone-600 mx-auto mb-3" />
            <p className="text-stone-700 font-semibold mb-1">Map Integration Placeholder</p>
            <p className="text-sm text-stone-600">
              Connect with Google Maps or Mapbox API for interactive map
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}
