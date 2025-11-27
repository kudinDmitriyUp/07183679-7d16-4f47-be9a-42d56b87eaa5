"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import AboutMetric from '@/components/sections/about/AboutMetric';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import TestimonialCardThree from '@/components/sections/testimonial/TestimonialCardThree';
import SocialProofTwo from '@/components/sections/socialProof/SocialProofTwo';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterBase from '@/components/sections/footer/FooterBase';
import { ShoppingCart, Users, Award, TrendingUp, Sparkles, ThumbsUp, Truck, Headphones, Shield } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="reveal-blur"
      borderRadius="soft"
      contentWidth="medium"
      sizing="small"
      background="gradientBars"
      cardStyle="glass-flat"
      primaryButtonStyle="flat"
      secondaryButtonStyle="glass"
      showBlurBottom={false}
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="Premium Motors"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "Inventory", id: "products" },
            { name: "About", id: "about" },
            { name: "Contact", id: "contact" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroOverlay
          title="Discover Your Perfect Vehicle"
          description="Explore our exclusive collection of premium vehicles. From luxury sedans to high-performance sports cars, find your dream car today."
          tag="Premium Selection"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_363eJKioEjv73lqgVwusUbrdZYb/uploaded-1764239652262-8jn67ysp.jpg"
          imageAlt="Luxury sports car showcase"
          textPosition="bottom-left"
          showBlur={true}
          showDimOverlay={true}
          buttons={[
            { text: "Browse Inventory", href: "products" },
            { text: "Schedule Test Drive", href: "contact" }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <AboutMetric
          title="Premium Motors - Your Trusted Automotive Partner Since 1995. We deliver excellence in every vehicle and exceptional service to every customer."
          metrics={[
            { icon: ShoppingCart, label: "Vehicles Sold", value: "15,000+" },
            { icon: Users, label: "Happy Customers", value: "12,000+" },
            { icon: Award, label: "Years Experience", value: "28+" },
            { icon: TrendingUp, label: "Industry Awards", value: "25+" }
          ]}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardOne
          title="Featured Vehicles"
          description="Browse our hand-selected inventory of premium vehicles. Each car undergoes rigorous inspection for quality and performance."
          tag="Latest Arrivals"
          tagIcon={Sparkles}
          textboxLayout="default"
          animationType="slide-up"
          gridVariant="three-columns-all-equal-width"
          products={[
            {
              id: "1",
              name: "2024 Premium Sedan",
              price: "$45,999",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_363eJKioEjv73lqgVwusUbrdZYb/uploaded-1764239652954-88634heu.jpg",
              imageAlt: "2024 Premium Sedan - Luxury vehicle"
            },
            {
              id: "2",
              name: "2023 Sport Coupe",
              price: "$52,499",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_363eJKioEjv73lqgVwusUbrdZYb/uploaded-1764239653671-7gnni8ok.jpg",
              imageAlt: "2023 Sport Coupe - High performance"
            },
            {
              id: "3",
              name: "2024 Electric Vehicle",
              price: "$38,899",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_363eJKioEjv73lqgVwusUbrdZYb/uploaded-1764239654313-igto8pqw.jpg",
              imageAlt: "2024 Electric Vehicle - Eco-friendly"
            }
          ]}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardThree
          title="Why Choose Premium Motors"
          description="We stand out in the automotive industry with our commitment to quality, service, and customer satisfaction."
          tag="Our Advantage"
          textboxLayout="default"
          animationType="slide-up"
          gridVariant="three-columns-all-equal-width"
          features={[
            {
              id: "01",
              title: "Expert Inspection",
              description: "Every vehicle undergoes comprehensive multi-point inspection and certification for guaranteed quality assurance.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_363eJKioEjv73lqgVwusUbrdZYb/uploaded-1764239655890-3tf28gkp.jpg",
              imageAlt: "Professional car inspection"
            },
            {
              id: "02",
              title: "Flexible Financing",
              description: "Work with our finance team to find the perfect payment plan tailored to your budget and needs.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_363eJKioEjv73lqgVwusUbrdZYb/uploaded-1764239659239-jxarj40r.jpg",
              imageAlt: "Finance team consultation"
            },
            {
              id: "03",
              title: "Extended Warranty",
              description: "All vehicles come with comprehensive warranty coverage and roadside assistance for peace of mind.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_363eJKioEjv73lqgVwusUbrdZYb/uploaded-1764239652262-8jn67ysp.jpg",
              imageAlt: "Warranty protection coverage"
            }
          ]}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardOne
          title="Our Track Record"
          description="Proven excellence in automotive retail and customer service"
          textboxLayout="default"
          animationType="slide-up"
          gridVariant="four-items-2x2-equal-grid"
          metrics={[
            {
              id: "1",
              value: "98%",
              title: "Customer",
              description: "Satisfaction Rating",
              icon: ThumbsUp
            },
            {
              id: "2",
              value: "500+",
              title: "vehicles",
              description: "In Active Inventory",
              icon: Truck
            },
            {
              id: "3",
              value: "24/7",
              title: "support",
              description: "Customer Care Available",
              icon: Headphones
            },
            {
              id: "4",
              value: "100%",
              title: "warranty",
              description: "Coverage Guaranteed",
              icon: Shield
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardThree
          title="What Our Customers Say"
          description="Real experiences from satisfied vehicle owners who trusted us with their automotive needs"
          tag="Success Stories"
          textboxLayout="default"
          animationType="slide-up"
          testimonials={[
            {
              id: "1",
              name: "Sarah Mitchell",
              handle: "@sarah_m_88",
              testimonial: "Exceptional service from start to finish. The team helped me find the perfect sedan and made the entire process seamless. Highly recommend!",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_363eJKioEjv73lqgVwusUbrdZYb/uploaded-1764239656759-y14ndb00.jpg",
              imageAlt: "Sarah Mitchell"
            },
            {
              id: "2",
              name: "James Rodriguez",
              handle: "@jrodriguez_auto",
              testimonial: "Best dealership experience I've had. The financing options were flexible and transparent. My new car is amazing!",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_363eJKioEjv73lqgVwusUbrdZYb/uploaded-1764239657278-1qmkx1q4.jpg",
              imageAlt: "James Rodriguez"
            },
            {
              id: "3",
              name: "Emily Chen",
              handle: "@emily_chen_drive",
              testimonial: "Professional staff, quality vehicles, fair pricing. They truly care about customer satisfaction. Five stars all the way!",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_363eJKioEjv73lqgVwusUbrdZYb/uploaded-1764239657937-v7mwn0zh.jpg",
              imageAlt: "Emily Chen"
            },
            {
              id: "4",
              name: "Michael Torres",
              handle: "@m_torres_2024",
              testimonial: "Purchased my dream car here. The warranty coverage and support are outstanding. Premium Motors is the real deal!",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_363eJKioEjv73lqgVwusUbrdZYb/uploaded-1764239658428-laf7dxpa.jpg",
              imageAlt: "Michael Torres"
            }
          ]}
        />
      </div>

      <div id="socialProof" data-section="socialProof">
        <SocialProofTwo
          title="Authorized Dealer For Premium Brands"
          description="We proudly represent the world's leading automotive manufacturers"
          textboxLayout="default"
          logos={[
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_363eJKioEjv73lqgVwusUbrdZYb/uploaded-1764239660002-p3bcp8rw.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_363eJKioEjv73lqgVwusUbrdZYb/uploaded-1764239660710-t46t0kt4.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_363eJKioEjv73lqgVwusUbrdZYb/uploaded-1764239661422-7alu2k5e.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_363eJKioEjv73lqgVwusUbrdZYb/uploaded-1764239661938-1y7rsno7.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_363eJKioEjv73lqgVwusUbrdZYb/uploaded-1764239662647-ng31ihev.jpg"
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Get In Touch"
          title="Ready to Find Your Perfect Vehicle?"
          description="Schedule a test drive, inquire about financing, or connect with our sales team. We are here to assist you with any automotive needs."
          inputPlaceholder="Enter your email address"
          buttonText="Contact Us"
          termsText="We respect your privacy. We will only contact you regarding your vehicle inquiry."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          logoText="Premium Motors"
          columns={[
            {
              title: "Inventory",
              items: [
                { label: "Browse Vehicles", href: "products" },
                { label: "New Arrivals", href: "products" },
                { label: "Special Offers", href: "products" }
              ]
            },
            {
              title: "Company",
              items: [
                { label: "About Us", href: "about" },
                { label: "Contact", href: "contact" },
                { label: "Careers", href: "#" }
              ]
            },
            {
              title: "Support",
              items: [
                { label: "FAQ", href: "#" },
                { label: "Warranty Info", href: "#" },
                { label: "Service Center", href: "#" }
              ]
            }
          ]}
          copyrightText="© 2025 Premium Motors. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}