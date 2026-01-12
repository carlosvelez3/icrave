import { Heart, Coffee, Users, Award, Leaf, Handshake } from 'lucide-react';
import Section from '../components/Section';
import ScrollReveal from '../components/ScrollReveal';
import Card from '../components/Card';
import VideoSection from '../components/VideoSection';

export default function About() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-stone-800 via-stone-900 to-amber-900 text-white py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Our Story
          </h1>
          <p className="text-xl md:text-2xl text-stone-200 leading-relaxed">
            Where passion for coffee meets commitment to community
          </p>
        </div>
      </section>

      <Section background="white" animation="fade">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-stone-700 leading-relaxed mb-6">
              iCrave Café was born from a simple belief: that exceptional coffee should be
              accessible to everyone, and that a neighborhood coffee shop can be a catalyst
              for community connection.
            </p>
            <p className="text-lg text-stone-600 leading-relaxed mb-6">
              Founded in 2022, we set out to create more than just another coffee shop.
              We envisioned a space where quality never compromises warmth, where barista
              expertise meets genuine hospitality, and where every guest feels valued from
              the moment they walk through our doors.
            </p>
            <p className="text-lg text-stone-600 leading-relaxed mb-6">
              Our founder, a third-generation coffee enthusiast, spent years traveling to
              coffee origins around the world—from the highlands of Ethiopia to the volcanic
              slopes of Guatemala. These experiences shaped our approach: respect for the
              farmers who grow our beans, dedication to sustainable practices, and an
              unwavering commitment to quality at every step.
            </p>
            <p className="text-lg text-stone-600 leading-relaxed mb-6">
              Today, iCrave Café stands as Leesville's destination for those who appreciate
              the craft behind their cup. We're proud to serve our community not just with
              exceptional coffee and food, but with a genuine commitment to being a gathering
              place where relationships flourish and memories are made.
            </p>
          </div>
        </div>
      </Section>

      <Section background="cream" animation="fade">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-4">
            Our Values
          </h2>
          <p className="text-xl text-stone-600 max-w-2xl mx-auto">
            The principles that guide everything we do
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ScrollReveal animation="scale" delay={0}>
            <Card>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-100 mb-6">
                <Award className="h-8 w-8 text-amber-700" />
              </div>
              <h3 className="text-2xl font-bold text-stone-900 mb-3">
                Quality First
              </h3>
              <p className="text-stone-600 leading-relaxed">
                We never compromise on quality. From sourcing the finest beans to training
                our baristas, excellence is our standard.
              </p>
            </div>
            </Card>
          </ScrollReveal>

          <ScrollReveal animation="scale" delay={100}>
            <Card>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-100 mb-6">
                <Users className="h-8 w-8 text-amber-700" />
              </div>
              <h3 className="text-2xl font-bold text-stone-900 mb-3">
                Community Connection
              </h3>
              <p className="text-stone-600 leading-relaxed">
                We're more than a business—we're neighbors. Supporting local initiatives
                and fostering connection is in our DNA.
              </p>
            </div>
            </Card>
          </ScrollReveal>

          <ScrollReveal animation="scale" delay={200}>
            <Card>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-100 mb-6">
                <Leaf className="h-8 w-8 text-amber-700" />
              </div>
              <h3 className="text-2xl font-bold text-stone-900 mb-3">
                Sustainability
              </h3>
              <p className="text-stone-600 leading-relaxed">
                From direct-trade relationships with farmers to eco-friendly practices,
                we're committed to caring for our planet.
              </p>
            </div>
            </Card>
          </ScrollReveal>

          <ScrollReveal animation="scale" delay={300}>
            <Card>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-100 mb-6">
                <Heart className="h-8 w-8 text-amber-700" />
              </div>
              <h3 className="text-2xl font-bold text-stone-900 mb-3">
                Genuine Hospitality
              </h3>
              <p className="text-stone-600 leading-relaxed">
                Every guest deserves to feel welcomed and valued. We take pride in
                remembering your name and your favorite order.
              </p>
            </div>
            </Card>
          </ScrollReveal>

          <ScrollReveal animation="scale" delay={400}>
            <Card>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-100 mb-6">
                <Coffee className="h-8 w-8 text-amber-700" />
              </div>
              <h3 className="text-2xl font-bold text-stone-900 mb-3">
                Craft & Expertise
              </h3>
              <p className="text-stone-600 leading-relaxed">
                Coffee is both art and science. Our team continuously hones their skills
                to deliver exceptional experiences.
              </p>
            </div>
            </Card>
          </ScrollReveal>

          <ScrollReveal animation="scale" delay={500}>
            <Card>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-100 mb-6">
                <Handshake className="h-8 w-8 text-amber-700" />
              </div>
              <h3 className="text-2xl font-bold text-stone-900 mb-3">
                Ethical Sourcing
              </h3>
              <p className="text-stone-600 leading-relaxed">
                We build direct relationships with coffee farmers, ensuring fair
                compensation and sustainable farming practices.
              </p>
            </div>
            </Card>
          </ScrollReveal>
        </div>
      </Section>

      <Section background="white" animation="fade">
        <VideoSection
          title="Experience iCrave Café"
          subtitle="Take a virtual tour and see what makes our cafe special"
          videos={[
            {
              id: 'cafe-tour',
              title: 'Café Atmosphere',
              description: 'Step inside and experience the warm, inviting atmosphere of iCrave Café',
              src: '/whatsapp_video_2025-12-06_at_13.07.35_f9b88a4f.mp4',
              poster: '/whatsapp_image_2025-12-06_at_13.07.52_a350a10a.jpg'
            }
          ]}
          columns={1}
        />
      </Section>

      <Section background="cream" animation="fade">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-6">
            Our Philosophy
          </h2>
          <div className="space-y-6 text-lg text-stone-600 leading-relaxed">
            <p>
              At iCrave, we believe coffee is more than a commodity—it's a connection point.
              It connects farmers to roasters, baristas to guests, and community members to
              one another.
            </p>
            <p>
              We approach each day with intention: intention in how we source our ingredients,
              how we prepare each drink, and how we welcome each person who walks through our
              doors. This mindfulness extends to our role in the Leesville community, where
              we strive to be a force for good.
            </p>
            <p>
              Whether you're a coffee connoisseur or simply looking for a comfortable place
              to start your morning, we're here to serve you with skill, warmth, and respect.
              Because at iCrave, every cup tells a story—and we're honored to be part of yours.
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}
