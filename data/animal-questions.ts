export interface AnimalQuestion {
  id: number;
  imageUrl: string;
  correctAnswer: string;
  options: string[];
  description: string;
}

export const ANIMAL_QUESTIONS: AnimalQuestion[] = [
  {
    id: 1,
    imageUrl: "https://images.unsplash.com/photo-1549366021-9f761d040a87?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80",
    correctAnswer: "Lion",
    options: ["Lion", "Tiger", "Leopard", "Cheetah"],
    description: "The king of the jungle with a magnificent mane"
  },
  {
    id: 2,
    imageUrl: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80",
    correctAnswer: "Elephant",
    options: ["Elephant", "Rhinoceros", "Hippopotamus", "Water Buffalo"],
    description: "The largest land mammal with a long trunk"
  },
  {
    id: 3,
    imageUrl: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80",
    correctAnswer: "Giraffe",
    options: ["Giraffe", "Okapi", "Llama", "Camel"],
    description: "The tallest animal in the world with a long neck"
  },
  {
    id: 4,
    imageUrl: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80",
    correctAnswer: "Zebra",
    options: ["Zebra", "Horse", "Donkey", "Mule"],
    description: "A horse-like animal with distinctive black and white stripes"
  },
  {
    id: 5,
    imageUrl: "https://images.unsplash.com/photo-1551069613-1904dbdcda11?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80",
    correctAnswer: "Penguin",
    options: ["Penguin", "Puffin", "Seal", "Walrus"],
    description: "A flightless bird that lives in cold climates and swims excellently"
  },
  {
    id: 6,
    imageUrl: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80",
    correctAnswer: "Panda",
    options: ["Panda", "Koala", "Polar Bear", "Black Bear"],
    description: "A black and white bear that loves eating bamboo"
  },
  {
    id: 7,
    imageUrl: "https://images.unsplash.com/photo-1571835782488-2bdc7c2d5acc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80",
    correctAnswer: "Kangaroo",
    options: ["Kangaroo", "Wallaby", "Wombat", "Koala"],
    description: "A marsupial that hops and carries babies in its pouch"
  },
  {
    id: 8,
    imageUrl: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80",
    correctAnswer: "Owl",
    options: ["Owl", "Eagle", "Hawk", "Falcon"],
    description: "A nocturnal bird of prey with large round eyes"
  },
  {
    id: 9,
    imageUrl: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80",
    correctAnswer: "Dolphin",
    options: ["Dolphin", "Whale", "Shark", "Seal"],
    description: "An intelligent marine mammal known for its playful nature"
  },
  {
    id: 10,
    imageUrl: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80",
    correctAnswer: "Butterfly",
    options: ["Butterfly", "Moth", "Dragonfly", "Bee"],
    description: "A colorful insect that goes through metamorphosis"
  },
  {
    id: 11,
    imageUrl: "https://images.unsplash.com/photo-1602491453631-e2a5ad90a131?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80",
    correctAnswer: "Sloth",
    options: ["Sloth", "Koala", "Lemur", "Monkey"],
    description: "A slow-moving mammal that hangs upside down in trees"
  },
  {
    id: 12,
    imageUrl: "https://images.unsplash.com/photo-1613550781329-2fb147c533d0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80",
    correctAnswer: "Peacock",
    options: ["Peacock", "Turkey", "Ostrich", "Flamingo"],
    description: "A colorful bird known for its magnificent tail feathers"
  }
];