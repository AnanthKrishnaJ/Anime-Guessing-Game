export interface AnimeQuestion {
  id: number;
  imageUrl: string;
  correctAnswer: string;
  options: string[];
  description: string;
  genre?: string;
  year?: number;
}

export const ANIME_QUESTIONS: AnimeQuestion[] = [
  // Shonen Classics
  {
    id: 1,
    imageUrl: "https://picsum.photos/seed/naruto-village/600/400",
    correctAnswer: "Naruto",
    options: ["Naruto", "One Piece", "Dragon Ball", "Attack on Titan"],
    description: "A young ninja with dreams of becoming Hokage",
    genre: "Shonen",
    year: 2002
  },
  {
    id: 2,
    imageUrl: "https://picsum.photos/seed/onepiece-ship/600/400",
    correctAnswer: "One Piece",
    options: ["One Piece", "Fairy Tail", "Naruto", "Hunter x Hunter"],
    description: "Pirates searching for the ultimate treasure",
    genre: "Shonen",
    year: 1999
  },
  {
    id: 3,
    imageUrl: "https://picsum.photos/seed/dragonball-fight/600/400",
    correctAnswer: "Dragon Ball Z",
    options: ["Dragon Ball Z", "Bleach", "Yu Yu Hakusho", "JoJo's Bizarre Adventure"],
    description: "A Saiyan warrior protects Earth from powerful enemies",
    genre: "Shonen",
    year: 1989
  },
  {
    id: 4,
    imageUrl: "https://picsum.photos/seed/bleach-sword/600/400",
    correctAnswer: "Bleach",
    options: ["Bleach", "Soul Eater", "Demon Slayer", "Blue Exorcist"],
    description: "A teenager becomes a Soul Reaper to protect the living world",
    genre: "Shonen",
    year: 2004
  },
  {
    id: 5,
    imageUrl: "https://picsum.photos/seed/hunterxhunter/600/400",
    correctAnswer: "Hunter x Hunter",
    options: ["Hunter x Hunter", "Yu Yu Hakusho", "Bleach", "Fairy Tail"],
    description: "A boy searches for his father who is a legendary Hunter",
    genre: "Shonen",
    year: 2011
  },

  // Modern Shonen
  {
    id: 6,
    imageUrl: "https://picsum.photos/seed/attackontitan-wall/600/400",
    correctAnswer: "Attack on Titan",
    options: ["Attack on Titan", "Death Note", "Demon Slayer", "My Hero Academia"],
    description: "Humanity's fight against giant humanoid creatures",
    genre: "Shonen",
    year: 2013
  },
  {
    id: 7,
    imageUrl: "https://picsum.photos/seed/demonslayer-sword/600/400",
    correctAnswer: "Demon Slayer",
    options: ["Demon Slayer", "Bleach", "Jujutsu Kaisen", "Tokyo Ghoul"],
    description: "A boy becomes a demon slayer to save his sister",
    genre: "Shonen",
    year: 2019
  },
  {
    id: 8,
    imageUrl: "https://picsum.photos/seed/myheroacademia/600/400",
    correctAnswer: "My Hero Academia",
    options: ["My Hero Academia", "One Punch Man", "Mob Psycho 100", "Fire Force"],
    description: "A world where people have superpowers called Quirks",
    genre: "Shonen",
    year: 2016
  },
  {
    id: 9,
    imageUrl: "https://picsum.photos/seed/jujutsukaisen/600/400",
    correctAnswer: "Jujutsu Kaisen",
    options: ["Jujutsu Kaisen", "Demon Slayer", "Tokyo Ghoul", "Bleach"],
    description: "Students fight cursed spirits in modern Japan",
    genre: "Shonen",
    year: 2020
  },
  {
    id: 10,
    imageUrl: "https://picsum.photos/seed/onepunchman/600/400",
    correctAnswer: "One Punch Man",
    options: ["One Punch Man", "Mob Psycho 100", "My Hero Academia", "Fire Force"],
    description: "A hero who can defeat any enemy with a single punch",
    genre: "Superhero",
    year: 2015
  },

  // Psychological/Thriller
  {
    id: 11,
    imageUrl: "https://picsum.photos/seed/deathnote-book/600/400",
    correctAnswer: "Death Note",
    options: ["Death Note", "Psycho-Pass", "Monster", "Code Geass"],
    description: "A high school student finds a supernatural notebook",
    genre: "Psychological Thriller",
    year: 2006
  },
  {
    id: 12,
    imageUrl: "https://picsum.photos/seed/psychopass-city/600/400",
    correctAnswer: "Psycho-Pass",
    options: ["Psycho-Pass", "Ghost in the Shell", "Akira", "Serial Experiments Lain"],
    description: "A dystopian future where crime is predicted before it happens",
    genre: "Cyberpunk",
    year: 2012
  },
  {
    id: 13,
    imageUrl: "https://picsum.photos/seed/monster-hospital/600/400",
    correctAnswer: "Monster",
    options: ["Monster", "Death Note", "Perfect Blue", "Paranoia Agent"],
    description: "A doctor pursues a former patient who became a serial killer",
    genre: "Psychological Thriller",
    year: 2004
  },
  {
    id: 14,
    imageUrl: "https://picsum.photos/seed/codegeass-mech/600/400",
    correctAnswer: "Code Geass",
    options: ["Code Geass", "Gundam", "Neon Genesis Evangelion", "Full Metal Panic"],
    description: "A prince gains the power of absolute obedience",
    genre: "Mecha",
    year: 2006
  },

  // Studio Ghibli
  {
    id: 15,
    imageUrl: "https://picsum.photos/seed/spiritedaway-bathhouse/600/400",
    correctAnswer: "Spirited Away",
    options: ["Spirited Away", "Princess Mononoke", "My Neighbor Totoro", "Howl's Moving Castle"],
    description: "A girl enters a world of spirits and magic",
    genre: "Fantasy",
    year: 2001
  },
  {
    id: 16,
    imageUrl: "https://picsum.photos/seed/princessmononoke/600/400",
    correctAnswer: "Princess Mononoke",
    options: ["Princess Mononoke", "Spirited Away", "Nausicaä", "Castle in the Sky"],
    description: "A young warrior fights to save the forest spirits",
    genre: "Fantasy",
    year: 1997
  },
  {
    id: 17,
    imageUrl: "https://picsum.photos/seed/totoro-tree/600/400",
    correctAnswer: "My Neighbor Totoro",
    options: ["My Neighbor Totoro", "Kiki's Delivery Service", "Ponyo", "The Cat Returns"],
    description: "Two sisters discover magical creatures in the countryside",
    genre: "Family",
    year: 1988
  },
  {
    id: 18,
    imageUrl: "https://picsum.photos/seed/howlscastle/600/400",
    correctAnswer: "Howl's Moving Castle",
    options: ["Howl's Moving Castle", "Castle in the Sky", "Spirited Away", "The Wind Rises"],
    description: "A girl is cursed with old age and seeks help from a wizard",
    genre: "Fantasy",
    year: 2004
  },

  // Sci-Fi/Cyberpunk
  {
    id: 19,
    imageUrl: "https://picsum.photos/seed/evangelion-eva/600/400",
    correctAnswer: "Neon Genesis Evangelion",
    options: ["Neon Genesis Evangelion", "Gundam", "Code Geass", "Darling in the FranXX"],
    description: "Teenagers pilot giant mechs to fight mysterious Angels",
    genre: "Mecha",
    year: 1995
  },
  {
    id: 20,
    imageUrl: "https://picsum.photos/seed/akira-motorcycle/600/400",
    correctAnswer: "Akira",
    options: ["Akira", "Ghost in the Shell", "Perfect Blue", "Psycho-Pass"],
    description: "A biker gang member gains psychic powers in Neo-Tokyo",
    genre: "Cyberpunk",
    year: 1988
  },
  {
    id: 21,
    imageUrl: "https://picsum.photos/seed/ghostshell/600/400",
    correctAnswer: "Ghost in the Shell",
    options: ["Ghost in the Shell", "Akira", "Serial Experiments Lain", "Psycho-Pass"],
    description: "A cyborg policewoman hunts hackers in a cyberpunk world",
    genre: "Cyberpunk",
    year: 1995
  },
  {
    id: 22,
    imageUrl: "https://picsum.photos/seed/cowboybebop-space/600/400",
    correctAnswer: "Cowboy Bebop",
    options: ["Cowboy Bebop", "Trigun", "Outlaw Star", "Space Dandy"],
    description: "Bounty hunters travel through space in 2071",
    genre: "Space Western",
    year: 1998
  },

  // Romance/Drama
  {
    id: 23,
    imageUrl: "https://picsum.photos/seed/yourname-comet/600/400",
    correctAnswer: "Your Name",
    options: ["Your Name", "Weathering with You", "A Silent Voice", "5 Centimeters per Second"],
    description: "Two teenagers share a profound, magical connection",
    genre: "Romance",
    year: 2016
  },
  {
    id: 24,
    imageUrl: "https://picsum.photos/seed/silentvoice/600/400",
    correctAnswer: "A Silent Voice",
    options: ["A Silent Voice", "Your Name", "I Want to Eat Your Pancreas", "Weathering with You"],
    description: "A boy seeks redemption for bullying a deaf classmate",
    genre: "Drama",
    year: 2016
  },
  {
    id: 25,
    imageUrl: "https://picsum.photos/seed/weathering-rain/600/400",
    correctAnswer: "Weathering with You",
    options: ["Weathering with You", "Your Name", "Garden of Words", "Children of the Sea"],
    description: "A boy meets a girl who can control the weather",
    genre: "Romance",
    year: 2019
  },

  // Classic Anime
  {
    id: 26,
    imageUrl: "https://picsum.photos/seed/fullmetal-alchemy/600/400",
    correctAnswer: "Fullmetal Alchemist: Brotherhood",
    options: ["Fullmetal Alchemist: Brotherhood", "Soul Eater", "Blue Exorcist", "D.Gray-man"],
    description: "Two brothers use alchemy to search for the Philosopher's Stone",
    genre: "Adventure",
    year: 2009
  },
  {
    id: 27,
    imageUrl: "https://picsum.photos/seed/sailormoon/600/400",
    correctAnswer: "Sailor Moon",
    options: ["Sailor Moon", "Cardcaptor Sakura", "Magic Knight Rayearth", "Revolutionary Girl Utena"],
    description: "A schoolgirl transforms into a magical warrior",
    genre: "Magical Girl",
    year: 1992
  },
  {
    id: 28,
    imageUrl: "https://picsum.photos/seed/pokemon-pikachu/600/400",
    correctAnswer: "Pokémon",
    options: ["Pokémon", "Digimon", "Yu-Gi-Oh!", "Beyblade"],
    description: "A boy travels the world catching creatures called Pokémon",
    genre: "Adventure",
    year: 1997
  },

  // Horror/Dark
  {
    id: 29,
    imageUrl: "https://picsum.photos/seed/tokyoghoul-mask/600/400",
    correctAnswer: "Tokyo Ghoul",
    options: ["Tokyo Ghoul", "Parasyte", "Attack on Titan", "Akame ga Kill"],
    description: "A college student becomes half-ghoul after a chance encounter",
    genre: "Horror",
    year: 2014
  },
  {
    id: 30,
    imageUrl: "https://picsum.photos/seed/parasyte-hand/600/400",
    correctAnswer: "Parasyte",
    options: ["Parasyte", "Tokyo Ghoul", "Another", "Elfen Lied"],
    description: "Alien parasites invade Earth by taking over human hosts",
    genre: "Horror",
    year: 2014
  },

  // Sports Anime
  {
    id: 31,
    imageUrl: "https://picsum.photos/seed/haikyuu-volleyball/600/400",
    correctAnswer: "Haikyuu!!",
    options: ["Haikyuu!!", "Kuroko's Basketball", "Captain Tsubasa", "Free!"],
    description: "High school students compete in competitive volleyball",
    genre: "Sports",
    year: 2014
  },
  {
    id: 32,
    imageUrl: "https://picsum.photos/seed/kuroko-basketball/600/400",
    correctAnswer: "Kuroko's Basketball",
    options: ["Kuroko's Basketball", "Slam Dunk", "Haikyuu!!", "Ace of Diamond"],
    description: "A phantom sixth man helps his basketball team reach the top",
    genre: "Sports",
    year: 2012
  },

  // Slice of Life
  {
    id: 33,
    imageUrl: "https://picsum.photos/seed/nichijou-school/600/400",
    correctAnswer: "Nichijou",
    options: ["Nichijou", "K-On!", "Lucky Star", "Azumanga Daioh"],
    description: "The absurd daily lives of high school students",
    genre: "Comedy",
    year: 2011
  },
  {
    id: 34,
    imageUrl: "https://picsum.photos/seed/kon-music/600/400",
    correctAnswer: "K-On!",
    options: ["K-On!", "Love Live!", "BanG Dream!", "Hibike! Euphonium"],
    description: "High school girls form a light music club",
    genre: "Music",
    year: 2009
  },

  // Isekai
  {
    id: 35,
    imageUrl: "https://picsum.photos/seed/rezero-mansion/600/400",
    correctAnswer: "Re:Zero",
    options: ["Re:Zero", "Konosuba", "That Time I Got Reincarnated as a Slime", "Overlord"],
    description: "A boy is transported to another world and can return by death",
    genre: "Isekai",
    year: 2016
  },
  {
    id: 36,
    imageUrl: "https://picsum.photos/seed/konosuba-party/600/400",
    correctAnswer: "Konosuba",
    options: ["Konosuba", "Re:Zero", "No Game No Life", "The Rising of the Shield Hero"],
    description: "A gamer dies and is reincarnated in an RPG-like world",
    genre: "Comedy",
    year: 2016
  },

  // More Modern Hits
  {
    id: 37,
    imageUrl: "https://picsum.photos/seed/mobpsycho-spirit/600/400",
    correctAnswer: "Mob Psycho 100",
    options: ["Mob Psycho 100", "One Punch Man", "Saiki K", "The Disastrous Life of Saiki K"],
    description: "A psychic middle schooler tries to live a normal life",
    genre: "Supernatural",
    year: 2016
  },
  {
    id: 38,
    imageUrl: "https://picsum.photos/seed/drstone-science/600/400",
    correctAnswer: "Dr. Stone",
    options: ["Dr. Stone", "Cells at Work!", "Promised Neverland", "Fire Force"],
    description: "A genius uses science to rebuild civilization after humanity turns to stone",
    genre: "Science Fiction",
    year: 2019
  },
  {
    id: 39,
    imageUrl: "https://picsum.photos/seed/promisedneverland/600/400",
    correctAnswer: "The Promised Neverland",
    options: ["The Promised Neverland", "Made in Abyss", "Another", "School-Live!"],
    description: "Children discover their orphanage is actually a farm",
    genre: "Thriller",
    year: 2019
  },
  {
    id: 40,
    imageUrl: "https://picsum.photos/seed/madeinabyss/600/400",
    correctAnswer: "Made in Abyss",
    options: ["Made in Abyss", "The Promised Neverland", "From the New World", "Girls' Last Tour"],
    description: "A girl descends into a mysterious and dangerous abyss",
    genre: "Adventure",
    year: 2017
  },

  // Fighting/Martial Arts
  {
    id: 41,
    imageUrl: "https://picsum.photos/seed/baki-fighter/600/400",
    correctAnswer: "Baki",
    options: ["Baki", "Kengan Ashura", "Hajime no Ippo", "Street Fighter"],
    description: "The ultimate underground fighting tournament",
    genre: "Martial Arts",
    year: 2018
  },
  {
    id: 42,
    imageUrl: "https://picsum.photos/seed/ippo-boxing/600/400",
    correctAnswer: "Hajime no Ippo",
    options: ["Hajime no Ippo", "Megalo Box", "Ashita no Joe", "Baki"],
    description: "A shy boy discovers his talent for boxing",
    genre: "Sports",
    year: 2000
  },

  // Music Anime
  {
    id: 43,
    imageUrl: "https://picsum.photos/seed/yourlieinapril/600/400",
    correctAnswer: "Your Lie in April",
    options: ["Your Lie in April", "Nodame Cantabile", "Beck", "Sound! Euphonium"],
    description: "A pianist rediscovers his love for music through a violinist",
    genre: "Music",
    year: 2014
  },
  {
    id: 44,
    imageUrl: "https://picsum.photos/seed/beck-guitar/600/400",
    correctAnswer: "Beck",
    options: ["Beck", "Nana", "Detroit Metal City", "K-On!"],
    description: "A teenager joins a rock band and discovers his musical talent",
    genre: "Music",
    year: 2004
  },

  // More Classics
  {
    id: 45,
    imageUrl: "https://picsum.photos/seed/rurouni-sword/600/400",
    correctAnswer: "Rurouni Kenshin",
    options: ["Rurouni Kenshin", "Samurai Champloo", "Sword Art Online", "Demon Slayer"],
    description: "A former assassin wanders Japan with a reverse-blade sword",
    genre: "Historical",
    year: 1996
  },
  {
    id: 46,
    imageUrl: "https://picsum.photos/seed/inuyasha-demon/600/400",
    correctAnswer: "InuYasha",
    options: ["InuYasha", "Ranma 1/2", "Urusei Yatsura", "Maison Ikkoku"],
    description: "A girl travels to feudal Japan to collect jewel shards",
    genre: "Adventure",
    year: 2000
  },
  {
    id: 47,
    imageUrl: "https://picsum.photos/seed/yugioh-cards/600/400",
    correctAnswer: "Yu-Gi-Oh!",
    options: ["Yu-Gi-Oh!", "Pokémon", "Digimon", "Beyblade"],
    description: "A boy solves an ancient puzzle and gains a mysterious power",
    genre: "Adventure",
    year: 2000
  },
  {
    id: 48,
    imageUrl: "https://picsum.photos/seed/digimon-partners/600/400",
    correctAnswer: "Digimon",
    options: ["Digimon", "Pokémon", "Yu-Gi-Oh!", "Zoids"],
    description: "Children are transported to a digital world with monster partners",
    genre: "Adventure",
    year: 1999
  },

  // More Recent Hits
  {
    id: 49,
    imageUrl: "https://picsum.photos/seed/chainsawman/600/400",
    correctAnswer: "Chainsaw Man",
    options: ["Chainsaw Man", "Hell's Paradise", "Dandadan", "Fire Punch"],
    description: "A devil hunter with chainsaw powers fights for his dreams",
    genre: "Action",
    year: 2022
  },
  {
    id: 50,
    imageUrl: "https://picsum.photos/seed/spyxfamily/600/400",
    correctAnswer: "Spy x Family",
    options: ["Spy x Family", "Kaguya-sama", "My Dress-Up Darling", "Horimiya"],
    description: "A spy, assassin, and telepath form a fake family",
    genre: "Comedy",
    year: 2022
  },

  // Horror Classics
  {
    id: 51,
    imageUrl: "https://picsum.photos/seed/hellsing-vampire/600/400",
    correctAnswer: "Hellsing Ultimate",
    options: ["Hellsing Ultimate", "Vampire Knight", "Seraph of the End", "Blood+"],
    description: "A vampire works for an organization that hunts supernatural threats",
    genre: "Horror",
    year: 2006
  },
  {
    id: 52,
    imageUrl: "https://picsum.photos/seed/another-curse/600/400",
    correctAnswer: "Another",
    options: ["Another", "Higurashi", "Corpse Party", "School-Live!"],
    description: "A student investigates a classroom curse that causes deaths",
    genre: "Horror",
    year: 2012
  },

  // Comedy
  {
    id: 53,
    imageUrl: "https://picsum.photos/seed/gintama-samurai/600/400",
    correctAnswer: "Gintama",
    options: ["Gintama", "Rurouni Kenshin", "Samurai Champloo", "Sword Art Online"],
    description: "A samurai does odd jobs in an alien-occupied Japan",
    genre: "Comedy",
    year: 2006
  },
  {
    id: 54,
    imageUrl: "https://picsum.photos/seed/grandblue-diving/600/400",
    correctAnswer: "Grand Blue",
    options: ["Grand Blue", "Free!", "Tsurune", "Run with the Wind"],
    description: "College students join a diving club but mostly just drink",
    genre: "Comedy",
    year: 2018
  },

  // Mecha
  {
    id: 55,
    imageUrl: "https://picsum.photos/seed/gundam-mobile/600/400",
    correctAnswer: "Mobile Suit Gundam",
    options: ["Mobile Suit Gundam", "Code Geass", "Neon Genesis Evangelion", "Full Metal Panic"],
    description: "Pilots control giant mobile suits in interstellar warfare",
    genre: "Mecha",
    year: 1979
  },
  {
    id: 56,
    imageUrl: "https://picsum.photos/seed/gurrenlagann/600/400",
    correctAnswer: "Gurren Lagann",
    options: ["Gurren Lagann", "Kill la Kill", "FLCL", "Dead Leaves"],
    description: "Humans pilot mechs to break free from underground oppression",
    genre: "Mecha",
    year: 2007
  },

  // More Romance
  {
    id: 57,
    imageUrl: "https://picsum.photos/seed/toradora-tiger/600/400",
    correctAnswer: "Toradora!",
    options: ["Toradora!", "Golden Time", "Lovely Complex", "Clannad"],
    description: "Two students help each other pursue their crushes",
    genre: "Romance",
    year: 2008
  },
  {
    id: 58,
    imageUrl: "https://picsum.photos/seed/clannad-family/600/400",
    correctAnswer: "Clannad",
    options: ["Clannad", "Angel Beats!", "Anohana", "Charlotte"],
    description: "A delinquent helps revive his school's drama club",
    genre: "Drama",
    year: 2007
  },

  // Adventure
  {
    id: 59,
    imageUrl: "https://picsum.photos/seed/onepeace-treasure/600/400",
    correctAnswer: "One Piece",
    options: ["One Piece", "Fairy Tail", "Black Clover", "Magi"],
    description: "A pirate crew searches for the legendary treasure One Piece",
    genre: "Adventure",
    year: 1999
  },
  {
    id: 60,
    imageUrl: "https://picsum.photos/seed/magi-magic/600/400",
    correctAnswer: "Magi",
    options: ["Magi", "Fairy Tail", "Seven Deadly Sins", "Arslan Senki"],
    description: "A boy explores dungeons with magical powers in an Arabian-inspired world",
    genre: "Adventure",
    year: 2012
  },

  // Additional Popular Series
  {
    id: 61,
    imageUrl: "https://picsum.photos/seed/fireforce-flames/600/400",
    correctAnswer: "Fire Force",
    options: ["Fire Force", "Soul Eater", "Blue Exorcist", "D.Gray-man"],
    description: "Firefighters with pyrokinetic abilities fight spontaneous human combustion",
    genre: "Supernatural",
    year: 2019
  },
  {
    id: 62,
    imageUrl: "https://picsum.photos/seed/blackclover-magic/600/400",
    correctAnswer: "Black Clover",
    options: ["Black Clover", "Fairy Tail", "Magi", "Seven Deadly Sins"],
    description: "A boy born without magic aims to become the Wizard King",
    genre: "Fantasy",
    year: 2017
  },
  {
    id: 63,
    imageUrl: "https://picsum.photos/seed/sevendeadly-sins/600/400",
    correctAnswer: "The Seven Deadly Sins",
    options: ["The Seven Deadly Sins", "Fairy Tail", "Magi", "Black Clover"],
    description: "A princess seeks legendary knights to save her kingdom",
    genre: "Fantasy",
    year: 2014
  },
  {
    id: 64,
    imageUrl: "https://picsum.photos/seed/overlord-skeleton/600/400",
    correctAnswer: "Overlord",
    options: ["Overlord", "That Time I Got Reincarnated as a Slime", "Log Horizon", "Sword Art Online"],
    description: "A player becomes trapped as an overpowered skeleton mage in a game world",
    genre: "Isekai",
    year: 2015
  },
  {
    id: 65,
    imageUrl: "https://picsum.photos/seed/nogamenolife/600/400",
    correctAnswer: "No Game No Life",
    options: ["No Game No Life", "Log Horizon", "Overlord", "The Rising of the Shield Hero"],
    description: "Two gaming siblings are transported to a world where everything is decided by games",
    genre: "Isekai",
    year: 2014
  },

  // More Classic Series
  {
    id: 66,
    imageUrl: "https://picsum.photos/seed/trigun-gun/600/400",
    correctAnswer: "Trigun",
    options: ["Trigun", "Cowboy Bebop", "Outlaw Star", "Desert Punk"],
    description: "A pacifist gunman is hunted on a desert planet",
    genre: "Western",
    year: 1998
  },
  {
    id: 67,
    imageUrl: "https://picsum.photos/seed/flcl-guitar/600/400",
    correctAnswer: "FLCL",
    options: ["FLCL", "Gurren Lagann", "Kill la Kill", "Dead Leaves"],
    description: "A boy's life changes when a mysterious girl crashes into it",
    genre: "Coming of Age",
    year: 2000
  },
  {
    id: 68,
    imageUrl: "https://picsum.photos/seed/lain-computer/600/400",
    correctAnswer: "Serial Experiments Lain",
    options: ["Serial Experiments Lain", "Ghost in the Shell", "Texhnolyze", "Ergo Proxy"],
    description: "A girl discovers the connection between the physical and digital worlds",
    genre: "Cyberpunk",
    year: 1998
  },
  {
    id: 69,
    imageUrl: "https://picsum.photos/seed/perfectblue/600/400",
    correctAnswer: "Perfect Blue",
    options: ["Perfect Blue", "Paprika", "Millennium Actress", "Tokyo Godfathers"],
    description: "A pop idol's transition to acting leads to psychological horror",
    genre: "Psychological Thriller",
    year: 1997
  },
  {
    id: 70,
    imageUrl: "https://picsum.photos/seed/paprika-dreams/600/400",
    correctAnswer: "Paprika",
    options: ["Paprika", "Perfect Blue", "Ghost in the Shell", "Akira"],
    description: "A device that allows therapists to enter patients' dreams is stolen",
    genre: "Science Fiction",
    year: 2006
  },

  // More Recent Popular Series
  {
    id: 71,
    imageUrl: "https://picsum.photos/seed/vinlandsaga/600/400",
    correctAnswer: "Vinland Saga",
    options: ["Vinland Saga", "Berserk", "Kingdom", "Golden Kamuy"],
    description: "A young Viking seeks revenge in medieval Scandinavia",
    genre: "Historical",
    year: 2019
  },
  {
    id: 72,
    imageUrl: "https://picsum.photos/seed/beastars-school/600/400",
    correctAnswer: "Beastars",
    options: ["Beastars", "Zootopia", "BNA", "Odd Taxi"],
    description: "Anthropomorphic animals navigate high school drama and instincts",
    genre: "Drama",
    year: 2019
  },
  {
    id: 73,
    imageUrl: "https://picsum.photos/seed/ranking-kings/600/400",
    correctAnswer: "Ranking of Kings",
    options: ["Ranking of Kings", "The Ancient Magus' Bride", "Made in Abyss", "Somali and the Forest Spirit"],
    description: "A deaf prince proves his worth to become a great king",
    genre: "Adventure",
    year: 2021
  },
  {
    id: 74,
    imageUrl: "https://picsum.photos/seed/oddtaxi-city/600/400",
    correctAnswer: "Odd Taxi",
    options: ["Odd Taxi", "Beastars", "BNA", "Aggretsuko"],
    description: "An eccentric walrus taxi driver gets involved in a mystery",
    genre: "Mystery",
    year: 2021
  },
  {
    id: 75,
    imageUrl: "https://picsum.photos/seed/kaguyasama/600/400",
    correctAnswer: "Kaguya-sama: Love Is War",
    options: ["Kaguya-sama: Love Is War", "Rent-a-Girlfriend", "Horimiya", "My Dress-Up Darling"],
    description: "Two student council members wage psychological warfare to make the other confess first",
    genre: "Romance Comedy",
    year: 2019
  }
];

// Helper function to get random questions
export const getRandomQuestions = (count: number = 10): AnimeQuestion[] => {
  const shuffled = [...ANIME_QUESTIONS].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

// Helper function to get questions by genre
export const getQuestionsByGenre = (genre: string): AnimeQuestion[] => {
  return ANIME_QUESTIONS.filter(question => question.genre === genre);
};

// Helper function to get questions by year range
export const getQuestionsByYearRange = (startYear: number, endYear: number): AnimeQuestion[] => {
  return ANIME_QUESTIONS.filter(question => 
    question.year && question.year >= startYear && question.year <= endYear
  );
};