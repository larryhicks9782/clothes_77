import { ClothingItem } from "./types";

export const INITIAL_CLOTHING_ITEMS: ClothingItem[] = [
  {
    id: "item_1",
    name: "Classic Denim Jacket",
    category: "outerwear",
    price: 89,
    timesWorn: 22,
    imageUrl: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=500&q=80",
    color: "Blue Denim",
    brand: "Levi's",
    size: "M",
    hasBgRemoved: true,
    createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "item_2",
    name: "White Organic Tee",
    category: "tops",
    price: 28,
    timesWorn: 45,
    imageUrl: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=500&q=80",
    color: "White",
    brand: "Everlane",
    size: "M",
    hasBgRemoved: true,
    createdAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "item_3",
    name: "Slim Fit Black Chinos",
    category: "bottoms",
    price: 75,
    timesWorn: 18,
    imageUrl: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=500&q=80",
    color: "Black",
    brand: "Lululemon",
    size: "32",
    hasBgRemoved: true,
    createdAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "item_4",
    name: "Premium Leather Boots",
    category: "shoes",
    price: 180,
    timesWorn: 12,
    imageUrl: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=500&q=80",
    color: "Brown Leather",
    brand: "Red Wing",
    size: "10",
    hasBgRemoved: true,
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "item_5",
    name: "Wool Knit Sweater",
    category: "outerwear",
    price: 110,
    timesWorn: 4,
    imageUrl: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=500&q=80",
    color: "Oatmeal Beige",
    brand: "Patagonia",
    size: "L",
    hasBgRemoved: false,
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "item_6",
    name: "Structured Gray Blazer",
    category: "outerwear",
    price: 149,
    timesWorn: 6,
    imageUrl: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=500&q=80",
    color: "Charcoal Gray",
    brand: "Zara",
    size: "40R",
    hasBgRemoved: false,
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "item_7",
    name: "Raw Indigo Jeans",
    category: "bottoms",
    price: 120,
    timesWorn: 30,
    imageUrl: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=500&q=80",
    color: "Dark Indigo",
    brand: "Nudie Jeans",
    size: "32",
    hasBgRemoved: true,
    createdAt: new Date(Date.now() - 75 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "item_8",
    name: "Minimalist White Sneakers",
    category: "shoes",
    price: 130,
    timesWorn: 55,
    imageUrl: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=500&q=80",
    color: "White Leather",
    brand: "Common Projects",
    size: "9.5",
    hasBgRemoved: true,
    createdAt: new Date(Date.now() - 100 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "item_9",
    name: "Classic Crewneck Tee",
    category: "tops",
    price: 32,
    timesWorn: 28,
    imageUrl: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=500&q=80",
    color: "Olive Green",
    brand: "Uniqlo",
    size: "M",
    hasBgRemoved: false,
    createdAt: new Date(Date.now() - 50 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "item_10",
    name: "Polarized Sunnies",
    category: "accessories",
    price: 150,
    timesWorn: 88,
    imageUrl: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=500&q=80",
    color: "Black / Tortoise",
    brand: "Ray-Ban",
    size: "OS",
    hasBgRemoved: true,
    createdAt: new Date(Date.now() - 120 * 24 * 60 * 60 * 1000).toISOString()
  }
];

export const PRESET_WEATHER = [
  { temp: "24", condition: "Sunny", icon: "Sun" },
  { temp: "15", condition: "Cool Breeze", icon: "Wind" },
  { temp: "11", condition: "Light Rain", icon: "CloudRain" },
  { temp: "4", condition: "Chilly Snow", icon: "Snowflake" },
  { temp: "30", condition: "Hot & Humid", icon: "Flame" }
];

export const CLOSET_LIMIT = 15;
export const FREE_WEEKLY_GENERATION_LIMIT = 3;
export const PREMIUM_MONTHLY_PRICE = "$4.99";
export const PREMIUM_YEARLY_PRICE = "$29.99";
