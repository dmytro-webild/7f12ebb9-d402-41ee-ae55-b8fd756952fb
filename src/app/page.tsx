"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardMedia from '@/components/sections/feature/FeatureCardMedia';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="largeSmallSizeLargeTitles"
        background="noise"
        cardStyle="glass-elevated"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Red Rock Gym"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "sparkles-gradient",
      }}
      title="Redefine Your Limits at Red Rock Gym"
      description="Experience elite-level training in the most premium facility. Your transformation starts here."
      buttons={[
        {
          text: "Book Appointment",
          href: "#contact",
        },
        {
          text: "Chat on WhatsApp",
          href: "https://wa.me/yournumber",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/full-shot-woman-looking-mirror_23-2149832703.jpg"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/man-walking-running-machine_1203-456.jpg",
          alt: "Man walking in a running machine",
        },
        {
          src: "http://img.b2bpic.net/free-photo/sports-woman-training-morning-gym_1157-28775.jpg",
          alt: "Sports woman training in a morning gym",
        },
        {
          src: "http://img.b2bpic.net/free-photo/trainer-helping-woman-while-practicing-pilates_107420-84998.jpg",
          alt: "Trainer helping a woman while practicing pilates",
        },
        {
          src: "http://img.b2bpic.net/free-photo/side-view-woman-looking-mirror_23-2149832697.jpg",
          alt: "Side view woman looking in the mirror",
        },
        {
          src: "http://img.b2bpic.net/free-photo/abstract-blur-hotel-lobby_74190-3799.jpg",
          alt: "Abstract blur hotel lobby",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "24/7 Elite Access",
        },
        {
          type: "text",
          text: "Premium Cardio Suite",
        },
        {
          type: "text",
          text: "Personalized Coaching",
        },
        {
          type: "text",
          text: "Luxury Recovery",
        },
        {
          type: "text",
          text: "High Performance",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardMedia
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          id: "f1",
          title: "Expert Coaches",
          description: "Certificated pros to guide your form.",
          tag: "Elite",
          imageSrc: "http://img.b2bpic.net/free-photo/young-women-gym-talking_23-2148419847.jpg",
        },
        {
          id: "f2",
          title: "24/7 Access",
          description: "Train on your schedule, anytime.",
          tag: "Flexibility",
          imageSrc: "http://img.b2bpic.net/free-photo/trainer-helping-woman-while-practicing-pilates_107420-85001.jpg",
        },
        {
          id: "f3",
          title: "Premium Gear",
          description: "World-class equipment for peak performance.",
          tag: "Quality",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-athletic-woman-exercising-rowing-machine-while-having-sports-training-fitness-center_637285-516.jpg",
        },
      ]}
      title="Why Elite Athletes Choose Us"
      description="We combine state-of-the-art facilities with expert guidance to ensure you hit your goals fast."
    />
  </div>

  <div id="services" data-section="services">
      <ProductCardTwo
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          brand: "Training",
          name: "1-on-1 Personal Training",
          price: "₹2,500/session",
          rating: 5,
          reviewCount: "50+",
          imageSrc: "http://img.b2bpic.net/free-photo/flamenco-dancers-studio_23-2149287123.jpg",
        },
        {
          id: "p2",
          brand: "Fitness",
          name: "Group HIIT Classes",
          price: "₹1,200/mo",
          rating: 5,
          reviewCount: "120+",
          imageSrc: "http://img.b2bpic.net/free-photo/gym-with-indoor-cycling-equipment_23-2149270209.jpg",
        },
        {
          id: "p3",
          brand: "Strength",
          name: "Advanced Powerlifting",
          price: "₹2,000/mo",
          rating: 4,
          reviewCount: "30+",
          imageSrc: "http://img.b2bpic.net/free-photo/sport-equipment-arrangement_23-2151747312.jpg",
        },
        {
          id: "p4",
          brand: "Wellness",
          name: "Nutritional Coaching",
          price: "₹1,500/mo",
          rating: 5,
          reviewCount: "40+",
          imageSrc: "http://img.b2bpic.net/free-photo/man-strength-guy-personal-bodybuilder_1139-708.jpg",
        },
        {
          id: "p5",
          brand: "Recovery",
          name: "Sports Massage Therapy",
          price: "₹1,800/session",
          rating: 5,
          reviewCount: "20+",
          imageSrc: "http://img.b2bpic.net/free-photo/gym-interior-with-equipment_93675-129242.jpg",
        },
        {
          id: "p6",
          brand: "Access",
          name: "Unlimited Gym Access",
          price: "₹999/mo",
          rating: 4,
          reviewCount: "200+",
          imageSrc: "http://img.b2bpic.net/free-photo/attractive-sports-girl-performs-exercises-hips-buttocks-healthy-lifestyle_78826-3370.jpg",
        },
      ]}
      title="Our Training Programs"
      description="Customized plans designed to deliver results."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Sarah J.",
          date: "Oct 2023",
          title: "Best choice!",
          quote: "The trainers are world-class. My transformation was huge.",
          tag: "Elite",
          avatarSrc: "http://img.b2bpic.net/free-photo/closeup-portrait-young-bearded-man_273609-15896.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/young-female-runner-nature_23-2148291424.jpg",
        },
        {
          id: "t2",
          name: "Michael K.",
          date: "Nov 2023",
          title: "Amazing gym",
          quote: "Clean, modern, and always helpful staff.",
          tag: "Quality",
          avatarSrc: "http://img.b2bpic.net/free-photo/young-fitness-woman-with-headband-armbands-smiling-cheerfully-showing-ok-sign-standing-green-wall_141793-100348.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-offers-pepper-home-kitchen-bright-mood-veggie-offer_169016-70976.jpg",
        },
        {
          id: "t3",
          name: "Emily R.",
          date: "Dec 2023",
          title: "Highly recommend",
          quote: "The atmosphere pushes you to do more every single day.",
          tag: "Elite",
          avatarSrc: "http://img.b2bpic.net/free-photo/selective-focus-funny-overweight-man-wearing-eyeglasses-is-workout-with-abs-handroller-healthy-copy-space_1150-58885.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/physical-activity-stats-around-person_23-2150163364.jpg",
        },
        {
          id: "t4",
          name: "David W.",
          date: "Jan 2024",
          title: "Top tier equipment",
          quote: "I have never seen gear this well-maintained anywhere.",
          tag: "Professional",
          avatarSrc: "http://img.b2bpic.net/free-photo/crazy-sports-man-angry-expression_1194-2134.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-young-handsome-sporty-man-wearing-headband-wristbands-clenching-fists-with-closed-eyes-isolated-blue-wall-with-copy-space_141793-101425.jpg",
        },
        {
          id: "t5",
          name: "Jessica L.",
          date: "Feb 2024",
          title: "Life changer",
          quote: "Red Rock Gym made me fall in love with fitness again.",
          tag: "Success",
          avatarSrc: "http://img.b2bpic.net/free-photo/front-view-smiley-man-training-gym_23-2150007130.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/female-yoga-instructor-exercising-gym_1303-21982.jpg",
        },
      ]}
      title="Real Results from Real Members"
      description="Don't take our word for it. Join the community thriving at Red Rock Gym."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Do you offer guest passes?",
          content: "Yes, we offer free guest passes for first-time visitors.",
        },
        {
          id: "q2",
          title: "Are trainers included?",
          content: "Yes, our trainers are available to help all members with their form.",
        },
        {
          id: "q3",
          title: "What are your hours?",
          content: "We are open 24/7 for all monthly members.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/crop-woman-taking-dumbbell-from-rack_23-2147789676.jpg"
      mediaAnimation="slide-up"
      title="Commonly Asked Questions"
      description="Find everything you need to know about joining our elite community."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Nike",
        "Adidas",
        "Under Armour",
        "GymShark",
        "Reebok",
        "Puma",
        "New Balance",
      ]}
      title="Trusted by Fitness Giants"
      description="We are partner with top-tier brands in the fitness world."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={true}
      title="Secure Your Slot Today"
      description="Ready to transform your life? Send us a message and we'll handle the rest."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "WhatsApp Number",
          required: true,
        },
        {
          name: "service",
          type: "text",
          placeholder: "Service Interest",
        },
      ]}
      textarea={{
        name: "notes",
        placeholder: "Any specific goals?",
        rows: 4,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/tablet-standing-isolated-table_1303-22646.jpg"
      buttonText="Book Now"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="RED ROCK GYM"
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#",
            },
            {
              label: "Careers",
              href: "#",
            },
          ],
        },
        {
          title: "Services",
          items: [
            {
              label: "Personal Training",
              href: "#",
            },
            {
              label: "Membership",
              href: "#",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy",
              href: "#",
            },
            {
              label: "Terms",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Red Rock Gym."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
