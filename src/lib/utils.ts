import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const BUSINESS_INFO = {
  name: "The Cafe Co. Bakes & Beans",
  shortName: "The Cafe Co.",
  tagline: "Where Every Sip Tells a Story",
  description:
    "A premium cafe and bakery in the heart of Haldwani, serving artisanal coffee, freshly baked goods, and crafted meals in a warm, inviting atmosphere.",
  location: {
    city: "Haldwani",
    state: "Uttarakhand",
    country: "India",
    full: "Haldwani, Uttarakhand, India",
  },
  hours: {
    open: "10:00 AM",
    close: "10:00 PM",
    display: "10:00 AM – 10:00 PM",
    note: "Open Daily",
  },
  contact: {
    phone: "+91 XXXXX XXXXX",
    email: "hello@thecafeco.in",
    instagram: "https://www.instagram.com/the.cafecompany",
    googleMaps:
      "https://maps.app.goo.gl/hqT6pLUpcUPPfZgVA",
  },
  social: {
    instagram: "https://www.instagram.com/the.cafecompany",
    facebook: "#",
    twitter: "#",
  },
} as const;

export const CATEGORIES = [
  {
    id: "coffee",
    name: "Coffee",
    description: "Artisanal brews crafted with passion",
    image: "/images/category-coffee.jpg",
    itemCount: 12,
  },
  {
    id: "pizza",
    name: "Pizza",
    description: "Wood-fired perfection in every slice",
    image: "/images/category-pizza.jpg",
    itemCount: 8,
  },
  {
    id: "burgers",
    name: "Burgers",
    description: "Gourmet patties, bold flavors",
    image: "/images/category-burgers.jpg",
    itemCount: 6,
  },
  {
    id: "desserts",
    name: "Desserts",
    description: "Handcrafted sweet indulgences",
    image: "/images/category-desserts.jpg",
    itemCount: 10,
  },
] as const;

export const SIGNATURE_DISHES = [
  {
    id: 1,
    name: "Cafe Co. Signature Latte",
    category: "Coffee",
    price: "₹180",
    description:
      "Our house specialty — a velvety smooth latte with a hint of vanilla and caramel, topped with delicate latte art.",
    image: "/images/dish-signature-latte.jpg",
    badge: "Bestseller",
  },
  {
    id: 2,
    name: "Truffle Mushroom Pizza",
    category: "Pizza",
    price: "₹320",
    description:
      "Wood-fired pizza loaded with wild mushrooms, truffle oil, mozzarella, and fresh arugula.",
    image: "/images/dish-truffle-pizza.jpg",
    badge: "Chef's Pick",
  },
  {
    id: 3,
    name: "Classic Cheesecake",
    category: "Desserts",
    description:
      "New York-style cheesecake with a buttery graham cracker crust and fresh berry compote.",
    price: "₹220",
    image: "/images/dish-cheesecake.jpg",
    badge: "Must Try",
  },
  {
    id: 4,
    name: "The Cafe Co. Burger",
    category: "Burgers",
    description:
      "Double-smashed patties with aged cheddar, caramelized onions, house sauce, and brioche bun.",
    price: "₹280",
    image: "/images/dish-burger.jpg",
    badge: "Popular",
  },
] as const;

export const REVIEWS = [
  {
    id: 1,
    name: "Priya Sharma",
    rating: 5,
    text: "Absolutely love this place! The ambiance is so cozy and the coffee is out of this world. The signature latte is a must-try. Perfect spot for weekend brunches with family.",
    date: "2 weeks ago",
    avatar: "/images/avatar-1.jpg",
  },
  {
    id: 2,
    name: "Rahul Verma",
    rating: 5,
    text: "Best cafe in Haldwani, hands down. The truffle mushroom pizza is incredible, and the staff is super friendly. We come here every weekend now!",
    date: "1 month ago",
    avatar: "/images/avatar-2.jpg",
  },
  {
    id: 3,
    name: "Ananya Joshi",
    rating: 5,
    text: "Such an Instagram-worthy place! The desserts are to die for, especially the cheesecake. Love the warm and inviting atmosphere.",
    date: "3 weeks ago",
    avatar: "/images/avatar-3.jpg",
  },
  {
    id: 4,
    name: "Karan Patel",
    rating: 4,
    text: "Great food, great vibes. The burger is probably the best I've had in town. Only suggestion — they should extend their hours a bit!",
    date: "2 months ago",
    avatar: "/images/avatar-4.jpg",
  },
  {
    id: 5,
    name: "Meera Singh",
    rating: 5,
    text: "This place is a gem! Every corner is photo-worthy. The coffee selection is amazing and the freshly baked pastries are heavenly. Highly recommend!",
    date: "1 week ago",
    avatar: "/images/avatar-5.jpg",
  },
] as const;

export const GALLERY_IMAGES = [
  { id: 1, src: "/images/gallery-1.jpg", alt: "Cafe interior ambiance", category: "ambiance" },
  { id: 2, src: "/images/gallery-2.jpg", alt: "Artisanal coffee preparation", category: "coffee" },
  { id: 3, src: "/images/gallery-3.jpg", alt: "Freshly baked pastries", category: "food" },
  { id: 4, src: "/images/gallery-4.jpg", alt: "Cozy seating area", category: "ambiance" },
  { id: 5, src: "/images/gallery-5.jpg", alt: "Signature dessert platter", category: "food" },
  { id: 6, src: "/images/gallery-6.jpg", alt: "Barista at work", category: "coffee" },
  { id: 7, src: "/images/gallery-7.jpg", alt: "Wood-fired pizza", category: "food" },
  { id: 8, src: "/images/gallery-8.jpg", alt: "Outdoor seating", category: "ambiance" },
  { id: 9, src: "/images/gallery-9.jpg", alt: "Latte art close-up", category: "coffee" },
  { id: 10, src: "/images/gallery-10.jpg", alt: "Burger and fries", category: "food" },
  { id: 11, src: "/images/gallery-11.jpg", alt: "Cake display", category: "food" },
  { id: 12, src: "/images/gallery-12.jpg", alt: "Cafe entrance", category: "ambiance" },
] as const;
