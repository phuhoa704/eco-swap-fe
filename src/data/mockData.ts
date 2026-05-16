export interface Item {
  readonly id: string;
  readonly title: string;
  readonly distance: string;
  readonly type: "Free" | "Swap Only" | "Swap or Free";
  readonly status: "Available" | "Reserved" | "Pending" | "Taken";
  readonly condition: "New" | "Used" | "Good" | "Fair";
  readonly category: string;
  readonly image: string;
  readonly postedAt: string;
  readonly description: string;
  readonly location: string;
  readonly owner: {
    readonly name: string;
    readonly avatar: string;
    readonly rating: number;
    readonly swaps: number;
  };
}

export interface Request {
  readonly id: string;
  readonly requestedBy: string;
  readonly itemName: string;
  readonly distance: string;
}

export interface Message {
  readonly id: string;
  readonly sender: string;
  readonly avatar: string;
  readonly preview: string;
  readonly time: string;
  readonly unread: boolean;
  readonly itemTitle: string;
}

export interface ChatMessage {
  readonly id: string;
  readonly content: string;
  readonly isMe: boolean;
  readonly time: string;
}

export const CATEGORIES = [
  "All Items",
  "Electronics",
  "Clothes",
  "Home",
  "Furniture",
  "Books",
  "Garden",
] as const;

export const items: Item[] = [
  {
    id: "1",
    title: "Wooden micro desk",
    distance: "2 miles away",
    type: "Free",
    status: "Available",
    condition: "Used",
    category: "Furniture",
    image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600&q=80",
    postedAt: "Oct 12, 2023",
    description:
      "Used for 1 year, great condition. Perfect for small spaces or a minimalist home office setup. Made from sustainably sourced oak. Some very minor scuffs on the back leg, otherwise pristine. Moving out and looking to find this a new home!",
    location: "Portland, OR (2.4 miles away)",
    owner: { name: "Julian Rivers", avatar: "https://i.pravatar.cc/48?img=12", rating: 4.9, swaps: 12 },
  },
  {
    id: "2",
    title: "Eco Kitchen Set",
    distance: "0.5 miles away",
    type: "Swap Only",
    status: "Available",
    condition: "Good",
    category: "Home",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80",
    postedAt: "Oct 10, 2023",
    description: "Full bamboo kitchen set including utensils, cutting board, and salad bowl.",
    location: "Portland, OR (0.5 miles away)",
    owner: { name: "Sarah Chen", avatar: "https://i.pravatar.cc/48?img=5", rating: 4.7, swaps: 8 },
  },
  {
    id: "3",
    title: "Mid-century Armchair",
    distance: "4.2 miles away",
    type: "Swap Only",
    status: "Reserved",
    condition: "Good",
    category: "Furniture",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
    postedAt: "Oct 08, 2023",
    description: "Beautiful mid-century modern armchair in excellent condition. Slight wear on armrests.",
    location: "Portland, OR (4.2 miles away)",
    owner: { name: "Marcus Lee", avatar: "https://i.pravatar.cc/48?img=33", rating: 4.5, swaps: 20 },
  },
  {
    id: "4",
    title: "Bamboo Side Table",
    distance: "1.2 miles away",
    type: "Free",
    status: "Available",
    condition: "New",
    category: "Furniture",
    image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=600&q=80",
    postedAt: "Oct 14, 2023",
    description: "Sturdy bamboo side table, never used. Received as a gift but already have one.",
    location: "Portland, OR (1.2 miles away)",
    owner: { name: "Elena Park", avatar: "https://i.pravatar.cc/48?img=9", rating: 5.0, swaps: 3 },
  },
  {
    id: "5",
    title: "Dual Monitor Stand",
    distance: "3.5 miles away",
    type: "Free",
    status: "Available",
    condition: "Used",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&q=80",
    postedAt: "Oct 13, 2023",
    description: "Adjustable dual monitor stand, great for home office setups.",
    location: "Portland, OR (3.5 miles away)",
    owner: { name: "Tom Wright", avatar: "https://i.pravatar.cc/48?img=51", rating: 4.8, swaps: 15 },
  },
  {
    id: "6",
    title: "Wall Shelf with Straps",
    distance: "0.8 miles away",
    type: "Free",
    status: "Available",
    condition: "Good",
    category: "Home",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    postedAt: "Oct 11, 2023",
    description: "Minimalist floating wall shelf with leather straps. Fits most wall types.",
    location: "Portland, OR (0.8 miles away)",
    owner: { name: "Amy Nguyen", avatar: "https://i.pravatar.cc/48?img=47", rating: 4.6, swaps: 6 },
  },
];

export const myItems: Item[] = [
  {
    id: "my-1",
    title: "Vintage Wooden Coffee Table",
    distance: "",
    type: "Free",
    status: "Available",
    condition: "Used",
    category: "Furniture",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
    postedAt: "Oct 12, 2023",
    description: "Classic wooden coffee table in great shape.",
    location: "Herne Hill",
    owner: { name: "David R.", avatar: "https://i.pravatar.cc/48?img=3", rating: 4.8, swaps: 12 },
  },
  {
    id: "my-2",
    title: "Modernist Floor Lamp",
    distance: "",
    type: "Swap Only",
    status: "Reserved",
    condition: "Good",
    category: "Lighting",
    image: "",
    postedAt: "Oct 08, 2023",
    description: "Sleek floor lamp, great for reading corners.",
    location: "Herne Hill",
    owner: { name: "David R.", avatar: "https://i.pravatar.cc/48?img=3", rating: 4.8, swaps: 12 },
  },
];

export const neighborRequests: Request[] = [
  { id: "r1", requestedBy: "Sarah", itemName: "Baby Stroller", distance: "0.8 miles away" },
  { id: "r2", requestedBy: "Marcus", itemName: "Electric Drill", distance: "1.5 miles away" },
  { id: "r3", requestedBy: "Elena", itemName: "Yoga Mat", distance: "3 miles away" },
];

export const messages: Message[] = [
  {
    id: "m1",
    sender: "Sarah Chen",
    avatar: "https://i.pravatar.cc/48?img=5",
    preview: "Hi! Is the wooden desk still available?",
    time: "2m ago",
    unread: true,
    itemTitle: "Wooden micro desk",
  },
  {
    id: "m2",
    sender: "Marcus Lee",
    avatar: "https://i.pravatar.cc/48?img=33",
    preview: "I can offer my electric drill for it 🔧",
    time: "1h ago",
    unread: true,
    itemTitle: "Vintage Coffee Table",
  },
  {
    id: "m3",
    sender: "Elena Park",
    avatar: "https://i.pravatar.cc/48?img=9",
    preview: "Perfect, I'll pick it up Saturday!",
    time: "3h ago",
    unread: false,
    itemTitle: "Bamboo Side Table",
  },
  {
    id: "m4",
    sender: "Tom Wright",
    avatar: "https://i.pravatar.cc/48?img=51",
    preview: "Thanks for the swap, great experience!",
    time: "Yesterday",
    unread: false,
    itemTitle: "Monitor Stand",
  },
];

export const chatMessages: ChatMessage[] = [
  { id: "c1", content: "Hi! Is the wooden desk still available?", isMe: false, time: "10:32 AM" },
  { id: "c2", content: "Yes it is! Are you interested?", isMe: true, time: "10:34 AM" },
  {
    id: "c3",
    content: "Definitely! I can offer my electric drill or a set of cookbooks in exchange.",
    isMe: false,
    time: "10:35 AM",
  },
  {
    id: "c4",
    content: "The cookbooks sound great actually. What titles do you have?",
    isMe: true,
    time: "10:37 AM",
  },
  {
    id: "c5",
    content: "I have the Ottolenghi collection and a few others. Want to meet this weekend?",
    isMe: false,
    time: "10:40 AM",
  },
];

export const currentUser = {
  name: "David R.",
  email: "david.r@email.com",
  location: "Herne Hill",
  bio: "Passionate about sustainability and community. Love giving items a second life!",
  avatar: "https://i.pravatar.cc/96?img=3",
  swaps: 12,
  co2Saved: 42,
  sustainabilityTip:
    "Repairing a chair instead of swapping it saves an average of 15kg in carbon emissions!",
};
