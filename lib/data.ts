export type Category = "All" | "Books" | "Electronics" | "Furniture" | "Clothes" | "Cycles" | "Other";
export type Condition = "Like New" | "Good" | "Used";

export interface College {
  id: string;
  name: string;
  city: string;
  state: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  oldPrice: number;
  seller: string;
  avatar: string;
  category: Category;
  emoji: string;
  condition: Condition;
  postedAt: string;
  collegeId: string;
}

export const CATEGORIES: { label: Category; emoji: string }[] = [
  { label: "All", emoji: "🛒" },
  { label: "Books", emoji: "📚" },
  { label: "Electronics", emoji: "💻" },
  { label: "Furniture", emoji: "🪑" },
  { label: "Clothes", emoji: "👕" },
  { label: "Cycles", emoji: "🚲" },
  { label: "Other", emoji: "📦" },
];

export const COLLEGES: College[] = [
  { id: "aissms", name: "AISSMS College of Engineering", city: "Pune", state: "Maharashtra" },
  { id: "coep", name: "College of Engineering Pune (COEP)", city: "Pune", state: "Maharashtra" },
  { id: "vjti", name: "Veermata Jijabai Technological Institute", city: "Mumbai", state: "Maharashtra" },
  { id: "bits-pilani", name: "BITS Pilani", city: "Pilani", state: "Rajasthan" },
  { id: "iit-bombay", name: "IIT Bombay", city: "Mumbai", state: "Maharashtra" },
  { id: "iit-delhi", name: "IIT Delhi", city: "New Delhi", state: "Delhi" },
  { id: "nit-surathkal", name: "NIT Karnataka (Surathkal)", city: "Mangalore", state: "Karnataka" },
  { id: "vit-vellore", name: "VIT University", city: "Vellore", state: "Tamil Nadu" },
  { id: "manipal", name: "Manipal Institute of Technology", city: "Manipal", state: "Karnataka" },
  { id: "srm", name: "SRM Institute of Science & Technology", city: "Chennai", state: "Tamil Nadu" },
  { id: "lpu", name: "Lovely Professional University", city: "Phagwara", state: "Punjab" },
  { id: "cu-chandigarh", name: "Chandigarh University", city: "Mohali", state: "Punjab" },
  { id: "amity-noida", name: "Amity University", city: "Noida", state: "Uttar Pradesh" },
  { id: "christ-bangalore", name: "Christ University", city: "Bengaluru", state: "Karnataka" },
  { id: "pes-bangalore", name: "PES University", city: "Bengaluru", state: "Karnataka" },
  { id: "rvce", name: "RV College of Engineering", city: "Bengaluru", state: "Karnataka" },
  { id: "pict", name: "Pune Institute of Computer Technology", city: "Pune", state: "Maharashtra" },
  { id: "mit-pune", name: "MIT College of Engineering", city: "Pune", state: "Maharashtra" },
  { id: "symbiosis", name: "Symbiosis Institute of Technology", city: "Pune", state: "Maharashtra" },
  { id: "dtu-delhi", name: "Delhi Technological University (DTU)", city: "New Delhi", state: "Delhi" },
];

export const PRODUCTS: Product[] = [
  { id: 1, name: "Engineering Mathematics Vol. 1", price: 180, oldPrice: 450, seller: "Rohit Sharma", avatar: "RS", category: "Books", emoji: "📗", condition: "Good", postedAt: "2025-01-10", collegeId: "aissms" },
  { id: 2, name: "Dell Inspiron 15 Laptop", price: 18500, oldPrice: 32000, seller: "Priya Mehta", avatar: "PM", category: "Electronics", emoji: "💻", condition: "Like New", postedAt: "2025-01-12", collegeId: "aissms" },
  { id: 3, name: "Single Cot Bed + Mattress", price: 2200, oldPrice: 5000, seller: "Aakash Tiwari", avatar: "AT", category: "Furniture", emoji: "🛏️", condition: "Used", postedAt: "2025-01-08", collegeId: "coep" },
  { id: 4, name: "Hero Cycle – 21 Speed", price: 3200, oldPrice: 6500, seller: "Sneha Kulkarni", avatar: "SK", category: "Cycles", emoji: "🚲", condition: "Good", postedAt: "2025-01-14", collegeId: "aissms" },
  { id: 5, name: "Data Structures – Cormen (CLRS)", price: 250, oldPrice: 700, seller: "Yash Bhosale", avatar: "YB", category: "Books", emoji: "📘", condition: "Like New", postedAt: "2025-01-15", collegeId: "bits-pilani" },
  { id: 6, name: "Arduino Starter Kit", price: 850, oldPrice: 1800, seller: "Neha Patil", avatar: "NP", category: "Electronics", emoji: "🔧", condition: "Good", postedAt: "2025-01-13", collegeId: "vjti" },
  { id: 7, name: "Study Table – Solid Wood", price: 1500, oldPrice: 3200, seller: "Ravi Chavan", avatar: "RC", category: "Furniture", emoji: "🪑", condition: "Used", postedAt: "2025-01-07", collegeId: "coep" },
  { id: 8, name: "College Hoodie – Size L", price: 350, oldPrice: 700, seller: "Ananya Joshi", avatar: "AJ", category: "Clothes", emoji: "👕", condition: "Good", postedAt: "2025-01-11", collegeId: "aissms" },
  { id: 9, name: "Casio FX-991ES Scientific Calc", price: 450, oldPrice: 900, seller: "Arjun Desai", avatar: "AD", category: "Electronics", emoji: "🧮", condition: "Like New", postedAt: "2025-01-16", collegeId: "pict" },
  { id: 10, name: "Drawing Board A1 + Stand", price: 300, oldPrice: 650, seller: "Kavya Rane", avatar: "KR", category: "Other", emoji: "📐", condition: "Good", postedAt: "2025-01-09", collegeId: "mit-pune" },
  { id: 11, name: "C Programming – Balagurusamy", price: 120, oldPrice: 320, seller: "Omkar Vaidya", avatar: "OV", category: "Books", emoji: "📙", condition: "Used", postedAt: "2025-01-06", collegeId: "bits-pilani" },
  { id: 12, name: "Mini Refrigerator 40L", price: 3800, oldPrice: 7500, seller: "Tanvi Sathe", avatar: "TS", category: "Furniture", emoji: "🧊", condition: "Like New", postedAt: "2025-01-17", collegeId: "vjti" },
  { id: 13, name: "Physics – H.C. Verma (2 vols)", price: 200, oldPrice: 600, seller: "Karan Singh", avatar: "KS", category: "Books", emoji: "📕", condition: "Good", postedAt: "2025-01-18", collegeId: "iit-bombay" },
  { id: 14, name: "Ergonomic Study Chair", price: 2800, oldPrice: 5500, seller: "Meera Iyer", avatar: "MI", category: "Furniture", emoji: "🪑", condition: "Like New", postedAt: "2025-01-19", collegeId: "vit-vellore" },
  { id: 15, name: "Raspberry Pi 4 (4GB)", price: 3200, oldPrice: 5000, seller: "Dev Patel", avatar: "DP", category: "Electronics", emoji: "🖥️", condition: "Like New", postedAt: "2025-01-20", collegeId: "manipal" },
];
