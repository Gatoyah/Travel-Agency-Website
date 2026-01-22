const destinationsData = [
    {
        id: 1,
        name: "Shadowpeak Canyon",
        location: "Colorado, USA",
        country: "USA",
        continent: "North America",
        type: "Mountain",
        price: 240,
        rating: 4.8,
        reviews: 124,
        image: "assets/images/dest-1.jpg",
        description: "Experience the thrill of hiking through ancient trails and breathtaking views. Shadowpeak Canyon offers a unique blend of adventure and serenity. Whether you are scaling the rugged cliffs or enjoying a peaceful sunset by the river, this destination has something for everyone.",
        highlights: [
            "Guided hiking tours included",
            "5-star forest lodge accommodation",
            "Professional photography session",
            "Local cuisine tasting events"
        ],
        itinerary: "Day 1: Arrival & Welcome Dinner. Day 2: Canyon Hike. Day 3: River Rafting. Day 4: Free Time. Day 5: Departure.",
        gallery: [
            "https://i.pinimg.com/1200x/bf/2c/4c/bf2c4c5be8e1ace220777ee3ac418993.jpg",
            "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
        ]
    },
    {
        id: 2,
        name: "Crimson Rift",
        location: "Wadi Rum, Jordan",
        country: "Jordan",
        continent: "Asia",
        type: "Adventure",
        price: 400,
        rating: 4.9,
        reviews: 85,
        image: "assets/images/dest-2.jpg",
        description: "Walk through the red sands of time in this historical desert adventure. The Crimson Rift is known for its mars-like landscape and ancient petroglyphs.",
        highlights: [
            "Camel Trekking",
            "Bedouin Camp Stay",
            "Stargazing Night",
            "Jeep Safari"
        ],
        itinerary: "Day 1: Jeep Tour. Day 2: Camel Trek. Day 3: Petra Visit. Day 4: Dead Sea float.",
        gallery: [
            "https://i.pinimg.com/1200x/57/ae/4d/57ae4d580f37aeac6a1d4b60927b10c8.jpg",
            "https://i.pinimg.com/1200x/30/b4/7e/30b47e25119e4ba17ce29e5874eb3212.jpg",
            "https://i.pinimg.com/1200x/fe/14/c1/fe14c1fc48685bbcb03bceb41b7fc988.jpg"
        ]
    },
    {
        id: 3,
        name: "Whispering Dunes",
        location: "Namib Desert, Namibia",
        country: "Namibia",
        continent: "Africa",
        type: "Adventure",
        price: 300,
        rating: 4.7,
        reviews: 92,
        image: "assets/images/dest-3.jpg",
        description: "Relax by the crystal clear waters where the desert meets the ocean. A surreal landscape that offers solitude and immense beauty.",
        highlights: [
            "Dune Boarding",
            "Coastal Flight",
            "Wildlife Photography",
            "Luxury Tent Stay"
        ],
        itinerary: "Day 1: Arrival. Day 2: Sossusvlei Tour. Day 3: Sandwich Harbour. Day 4: Departure.",
        gallery: [
            "https://i.pinimg.com/736x/4c/d4/49/4cd4498e5ceee1d225b9c2a6c6d4573d.jpg",
            "https://i.pinimg.com/736x/ac/66/a5/ac66a5aa088f101de1d258e375cfc911.jpg",
            "https://i.pinimg.com/1200x/33/12/4b/33124b9d644308394ebc90cdde03ea53.jpg"
        ]
    },
    {
        id: 4,
        name: "Amalfi Coast",
        location: "Salerno, Italy",
        country: "Italy",
        continent: "Europe",
        type: "Beach",
        price: 550,
        rating: 4.9,
        reviews: 200,
        image: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        description: "Explore the stunning coastline of the Amalfi Coast, known for its picturesque towns, clear waters, and delicious Italian cuisine.",
        highlights: ["Boat Tour", "Limoncello Tasting", "Positano Visit", "Historic Villa Tours"],
        itinerary: "Day 1: Naples to Amalfi. Day 2: Positano. Day 3: Capri. Day 4: Ravello.",
        gallery: [
            "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1533105079780-92b9be482077?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
        ]
    },
    {
        id: 5,
        name: "Swiss Alps",
        location: "Zermatt, Switzerland",
        country: "Switzerland",
        continent: "Europe",
        type: "Mountain",
        price: 800,
        rating: 5.0,
        reviews: 150,
        image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        description: "The ultimate destination for skiing, snowboarding, and enjoying the luxury of high-altitude resorts.",
        highlights: ["Skiing", "Matterhorn View", "Luxury Spa", "Chocolate Tasting"],
        itinerary: "Day 1: Geneva to Zermatt. Day 2: Skiing. Day 3: Gornergrat Railway. Day 4: Spa Day.",
        gallery: [
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1548784176-589f81d898d6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
        ]
    },
    {
        id: 6,
        name: "Phi Phi Islands",
        location: "Krabi, Thailand",
        country: "Thailand",
        continent: "Asia",
        type: "Beach",
        price: 120,
        rating: 4.6,
        reviews: 310,
        image: "https://images.unsplash.com/photo-1542259671-8c8f6158cb12?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        description: "A tropical paradise with turquoise waters, limestone cliffs, and vibrant marine life.",
        highlights: ["Island Hopping", "Snorkeling", "Maya Bay", "Thai Cooking Class"],
        itinerary: "Day 1: Arrival Phuket. Day 2: Phi Phi Ferry. Day 3: Snorkeling Tour. Day 4: Beach Party.",
        gallery: [
            "https://images.unsplash.com/photo-1542259671-8c8f6158cb12?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
        ]
    },
    {
        id: 7,
        name: "Kyoto Ancient Temples",
        location: "Kyoto, Japan",
        country: "Japan",
        continent: "Asia",
        type: "City",
        price: 350,
        rating: 4.8,
        reviews: 220,
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        description: "Immerse yourself in the tranquility of ancient temples, bamboo forests, and traditional tea ceremonies.",
        highlights: ["Fushimi Inari", "Tea Ceremony", "Arashiyama Bamboo Grove", "Gion District"],
        itinerary: "Day 1: Arrival. Day 2: Temple Tour. Day 3: Nara Day Trip. Day 4: Departure.",
        gallery: [
            "https://i.pinimg.com/1200x/04/b9/7c/04b97cd1cdd7b94f57bffe9ae54bdffd.jpg",
            "https://i.pinimg.com/1200x/a6/d8/c6/a6d8c698649394fdb5f2d533a21d3066.jpg",
            "https://i.pinimg.com/1200x/78/a5/e1/78a5e10f9e621a64225e9e08b8fccac4.jpg"
        ]
    },
    {
        id: 8,
        name: "Serengeti Safari",
        location: "Tanzania",
        country: "Tanzania",
        continent: "Africa",
        type: "Adventure",
        price: 900,
        rating: 4.9,
        reviews: 75,
        image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", /* reused safari image */
        description: "Witness the Great Migration and the Big Five in their natural habitat.",
        highlights: ["Game Drives", "Hot Air Balloon Safari", "Masai Village", "Luxury Camping"],
        itinerary: "Day 1: Arusha. Day 2-4: Serengeti. Day 5: Ngorongoro.",
        gallery: [
            "https://i.pinimg.com/1200x/c9/84/59/c984590dc7e9090b4a1b7d898a4eed7b.jpg",
            "https://i.pinimg.com/736x/0f/2c/91/0f2c91388a9f32792059623d4da5bf66.jpg",
            "https://i.pinimg.com/736x/2e/3a/f1/2e3af1eec0f5c9f47b977d0cc918a41b.jpg"
        ]
    }
];
