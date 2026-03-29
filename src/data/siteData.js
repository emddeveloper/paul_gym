import {
  FaAppleAlt,
  FaBolt,
  FaDumbbell,
  FaFireAlt,
  FaHeartbeat,
  FaRunning,
} from "react-icons/fa";
import gymImage01 from "../public/13om3dtcc11qwy9-76duaohtlg.jpeg";
import gymImage02 from "../public/1672q16tqknln9m-c4r22s4ifk.jpeg";
import gymImage03 from "../public/68vpo0d0ng8hp1q-ptjxu00u5b.jpeg";
import gymImage04 from "../public/7pdvxjsuby27oq7-115pbrl1d6.jpeg";
import gymImage05 from "../public/duu3l1pwu8vqk1t-rt61luy0r0.jpeg";
import gymImage06 from "../public/etkdowobae2kvaq-i3151hizly.jpeg";
import gymImage07 from "../public/jzwc52z7re1crq9-rfn82zozmf.jpeg";
import gymImage08 from "../public/m0devwe83fbr2f4-23zrnjgnil.jpeg";
import paulLogo from "../public/paul_logo.jpg";
import gymImage09 from "../public/pr9h869f01wimxo-myyd0op24c.jpeg";

export const brandLogo = paulLogo;
export const heroBackgroundImage = gymImage08;
export const aboutFeatureImage = gymImage02;
export const transformationBeforeImage = gymImage03;
export const transformationAfterImage = gymImage07;

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export const heroStats = [
  { value: 500, suffix: "+", label: "Active Members" },
  { value: 10, suffix: "+", label: "Certified Trainers" },
  { value: 100, suffix: "+", label: "Transformations" },
];

export const heroImages = [
  {
    src: gymImage04,
    alt: "Paul's Fitness Gym training floor in action",
    tag: "Strength",
  },
  {
    src: gymImage01,
    alt: "Members training with focused intensity",
    tag: "Coaching",
  },
  {
    src: gymImage02,
    alt: "Cardio and conditioning setup inside the gym",
    tag: "Cardio",
  },
  {
    src: gymImage03,
    alt: "Transformation-focused training session",
    tag: "Transformation",
  },
  {
    src: gymImage05,
    alt: "Premium gym ambience and equipment",
    tag: "Ambience",
  },
  {
    src: gymImage06,
    alt: "Spacious premium gym interior",
    tag: "Interior",
  },
  {
    src: gymImage07,
    alt: "Workout transformation energy",
    tag: "Results",
  },
  {
    src: gymImage08,
    alt: "Paul's Fitness Gym environment",
    tag: "Atmosphere",
  },
  {
    src: gymImage09,
    alt: "High-energy workout moment at Paul's Fitness Gym",
    tag: "Intensity",
  },
];

export const services = [
  {
    title: "Weight Training",
    description: "Structured strength sessions built around progressive overload, technique, and measurable gains.",
    icon: FaDumbbell,
  },
  {
    title: "Personal Training",
    description: "1-on-1 coaching for form correction, accountability, and faster, safer results.",
    icon: FaBolt,
  },
  {
    title: "Cardio Training",
    description: "Fat-burning treadmill, bike, and conditioning routines to support endurance and heart health.",
    icon: FaRunning,
  },
  {
    title: "Fat Loss Programs",
    description: "Goal-based plans that combine training intensity, recovery, and nutrition support.",
    icon: FaFireAlt,
  },
  {
    title: "Muscle Gain Programs",
    description: "Hypertrophy-focused programming tailored for consistent strength and size improvement.",
    icon: FaHeartbeat,
  },
  {
    title: "Diet & Nutrition Guidance",
    description: "Simple, sustainable meal guidance to help every workout translate into real progress.",
    icon: FaAppleAlt,
  },
];

export const galleryImages = [
  {
    src: gymImage01,
    alt: "Strength training zone",
  },
  {
    src: gymImage02,
    alt: "Cardio training setup",
  },
  {
    src: gymImage03,
    alt: "Transformation-focused training session",
  },
  {
    src: gymImage04,
    alt: "Gym floor energy and movement",
  },
  {
    src: gymImage05,
    alt: "Equipment and free-weight area",
  },
  {
    src: gymImage06,
    alt: "Spacious premium gym interior",
  },
  {
    src: gymImage07,
    alt: "Workout transformation energy",
  },
  {
    src: gymImage08,
    alt: "Paul's Fitness Gym environment",
  },
  {
    src: gymImage09,
    alt: "Real member training moment",
  },
];

export const pricingPlans = [
  {
    name: "Basic Plan",
    price: "₹999",
    period: "/month",
    description: "A strong starting point for everyday training consistency.",
    features: ["Gym Access", "Basic Equipment", "Locker Facility"],
    isPopular: false,
  },
  {
    name: "Standard Plan",
    price: "₹1,499",
    period: "/month",
    description: "The best balance of coaching, equipment access, and momentum.",
    features: ["Gym + Cardio", "Trainer Guidance", "Diet Plan"],
    isPopular: true,
  },
  {
    name: "Premium Plan",
    price: "₹2,499",
    period: "/month",
    description: "High-touch coaching for accelerated transformation and accountability.",
    features: [
      "Personal Trainer",
      "Customized Workout Plan",
      "Diet + Progress Tracking",
      "Priority Support",
    ],
    isPopular: false,
  },
];

export const slots = [
  {
    label: "Morning",
    time: "6:00 AM - 10:00 AM",
    badge: "Crowd-Free Hours",
  },
  {
    label: "Afternoon",
    time: "12:00 PM - 4:00 PM",
    badge: "Crowd-Free Hours",
  },
  {
    label: "Evening",
    time: "5:00 PM - 10:00 PM",
    badge: "Peak Hours",
  },
];

export const achievements = [
  { value: 4.9, suffix: "★", label: "Rating" },
  { value: 40, suffix: "+", label: "Reviews" },
  { value: 100, suffix: "+", label: "Transformations" },
  { value: 2, suffix: "+", label: "Years Experience" },
];

export const testimonials = [
  {
    quote: "Best gym in Howrah. Clean, motivating, and the trainers really pay attention.",
    author: "Aritra S.",
  },
  {
    quote: "Amazing equipment and trainers. I saw better consistency here in months than years elsewhere.",
    author: "Riya M.",
  },
  {
    quote: "Affordable and high quality. The ambience feels premium without being intimidating.",
    author: "Sanjib P.",
  },
];

export const trainers = [
  {
    name: "Rohit Sen",
    role: "Strength Coach",
    image:
      "https://images.unsplash.com/photo-1566753323558-f4e0952af115?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Ananya Das",
    role: "Fat Loss Expert",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Vikram Roy",
    role: "Bodybuilding Trainer",
    image:
      "https://images.unsplash.com/photo-1549476464-37392f717541?auto=format&fit=crop&w=700&q=80",
  },
];

export const contactInfo = {
  address: "Near Ranihati More, NH16 Road, Nabaghara, Howrah, West Bengal 711322",
  timings: "7:00 AM - 10:00 PM",
  phoneDisplay: "+91 90000 00000",
  phoneHref: "tel:+919000000000",
  whatsappHref:
    "https://wa.me/919000000000?text=Hi%20Paul's%20Fitness%20Gym%2C%20I%20want%20to%20know%20about%20membership%20plans.",
};
