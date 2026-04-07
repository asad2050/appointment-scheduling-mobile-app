export interface Provider {
  id: string;
  name: string;
  category: string;
  rating: number;
  reviews: number;
  location: string;
  bio: string;
  image: any; // Changed to any to support both string URIs and required local assets
  availableSlots: string[];
}

export const categories = [
  "Doctor",
  "Salon",
  "Tutor",
  "Mechanic",
  "Consultant",
];

export const providers: Provider[] = [
  {
    id: "1",
    name: "Dr. Priya Sharma",
    category: "Doctor",
    rating: 4.8,
    reviews: 128,
    location: "Mumbai",
    bio: "General physician with 8+ years of experience.",
    image: require("../assets/images/avatar_1f.jpg"),
    availableSlots: ["10:00 AM", "10:30 AM", "11:00 AM"],
  },
  {
    id: "2",
    name: "Ravi Hair Studio",
    category: "Salon",
    rating: 4.6,
    reviews: 84,
    location: "Andheri West",
    bio: "Modern salon services for men and women.",
    image: require("../assets/images/hair_studio.jpg"),
    availableSlots: ["1:00 PM", "2:00 PM", "4:00 PM"],
  },
  {
    id: "3",
    name: "Amit Verma",
    category: "Tutor",
    rating: 4.9,
    reviews: 210,
    location: "Online",
    bio: "Math tutor for school and competitive exams.",
    image: require("../assets/images/avatar_2m.jpg"),
    availableSlots: ["6:00 PM", "7:00 PM", "8:00 PM"],
  },
];
