import { Crown, HeartHandshake, Syringe, Users, Smile, Activity } from 'lucide-react';
import { Section, ServiceItem, TimelineEvent, Testimonial, BlogPost } from './types';

export const SECTIONS: Section[] = [
  { id: 'hero', label: 'Overview' },
  { id: 'philosophy', label: 'Philosophy' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'services', label: 'Services' },
  { id: 'doctor', label: 'Doctor' },
  { id: 'trust', label: 'Trust' },
  { id: 'education', label: 'Insights' },
  { id: 'contact', label: 'Contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'implants',
    title: 'Dental Implants',
    description: 'Restore your smile’s function and aesthetics with precision-placed implants. We use top-tier materials to ensure longevity, mimicking the natural root structure for a seamless, durable restoration.',
    icon: Crown
  },
  {
    id: 'veneers',
    title: 'Porcelain Veneers',
    description: 'Custom-crafted ceramic shells designed to transform your smile. Whether correcting chips, gaps, or discoloration, our veneers offer a radiant, natural appearance with minimal tooth alteration.',
    icon: Smile
  },
  {
    id: 'sedation',
    title: 'Sedation Dentistry',
    description: 'Experience anxiety-free dental care. Our sedation protocols ensure you remain calm and comfortable throughout complex procedures, making your transformation journey peaceful and stress-free.',
    icon: Syringe
  },
  {
    id: 'rehab',
    title: 'Full Mouth Rehab',
    description: 'A comprehensive approach to rebuilding your smile. We combine prosthodontics, periodontics, and restorative techniques to return full function and beauty to patients with complex dental needs.',
    icon: Activity
  },
  {
    id: 'dentures',
    title: 'Dentures & Partials',
    description: 'Modern dentures that fit securely and look natural. We craft prosthetics that restore your ability to eat, speak, and smile with confidence, customized to your unique facial structure.',
    icon: Users
  },
  {
    id: 'perio',
    title: 'Periodontal Care',
    description: 'The foundation of a healthy smile lies in gum health. We provide gentle, effective treatments for gum disease to protect your teeth and support overall systemic health.',
    icon: HeartHandshake
  }
];

export const TIMELINE: TimelineEvent[] = [
  {
    year: '1989',
    title: 'Dental Training Completed',
    description: 'Dr. Frydman completes his rigorous dental training at Universidad Intercontinental in Mexico City, laying the foundation for clinical excellence.'
  },
  {
    year: '1990',
    title: 'Rural Community Service',
    description: 'Dedicated a year to delivering essential dental care in underserved rural communities, solidifying a philosophy of compassion.'
  },
  {
    year: '1995',
    title: 'Prosthodontic Specialization',
    description: 'Advanced residency focused on complex restoration and rehabilitation, mastering the art of the perfect smile.'
  },
  {
    year: 'Present',
    title: 'South Florida Dental Care',
    description: 'Leading a premier practice in Hollywood, FL, blending decades of expertise with cutting-edge technology.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Sarah J.", rating: 5, text: "Dr. Frydman changed my life. The veneers look so natural, I can't stop smiling." },
  { id: 2, name: "Michael R.", rating: 5, text: "Professional, clean, and incredibly kind. Best dental experience in Florida." },
  { id: 3, name: "Elena G.", rating: 5, text: "I was terrified of the dentist. The sedation options made it a breeze." }
];

export const BLOG_POSTS: BlogPost[] = [
  { id: 1, title: "The Art of the Natural Smile", excerpt: "Why symmetry isn't always the answer in aesthetic dentistry.", author: "Dr. L. Frydman", date: "Oct 12, 2023", isFeatured: true },
  { id: 2, title: "Understanding Implant Longevity", excerpt: "Key factors that influence the lifespan of your dental implants.", author: "Staff", date: "Sep 28, 2023" },
  { id: 3, title: "Sedation: Myth vs Reality", excerpt: "De-mystifying the process of sedation for anxious patients.", author: "Dr. L. Frydman", date: "Sep 15, 2023", isFeatured: true },
];