const sampleListings = [
  {
    title: "Beach House with Sunset View",
    description: "Enjoy stunning sunset views from this beautiful beach house.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1493558103817-58b2924bce98"
    },
    price: 3200,
    location: "Goa",
    country: "India"
  },
  {
    title: "Hilltop Cottage",
    description: "A peaceful retreat located on top of the hills.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1449844908441-8829872d2607"
    },
    price: 2100,
    location: "Shimla",
    country: "India"
  },
  {
    title: "Urban Studio Apartment",
    description: "Compact and modern studio in a busy urban area.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267"
    },
    price: 1700,
    location: "Delhi",
    country: "India"
  },
  {
    title: "Luxury Penthouse",
    description: "Top-floor penthouse with skyline views and modern design.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1507089947367-19c1da9775ae"
    },
    price: 7000,
    location: "Bangalore",
    country: "India"
  },
  {
    title: "Farmhouse Stay",
    description: "Experience rural life in this comfortable farmhouse.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1505691938895-1758d7feb511"
    },
    price: 1400,
    location: "Pune",
    country: "India"
  },
  {
    title: "Desert Camp",
    description: "Stay under the stars in a traditional desert camp.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
    },
    price: 2600,
    location: "Jaisalmer",
    country: "India"
  },
  {
    title: "Lake View Apartment",
    description: "Relax with scenic lake views from your balcony.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1493809842364-78817add7ffb"
    },
    price: 2300,
    location: "Nainital",
    country: "India"
  },
  {
    title: "Treehouse Stay",
    description: "Live among nature in this unique treehouse.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1505691723518-36a5ac3be353"
    },
    price: 3000,
    location: "Kerala",
    country: "India"
  },
  {
    title: "Hostel Dorm",
    description: "Affordable dormitory stay for backpackers.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1554995207-c18c203602cb"
    },
    price: 500,
    location: "Varanasi",
    country: "India"
  },
  {
    title: "Heritage Haveli",
    description: "Stay in a traditional haveli with royal architecture.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1568605114967-8130f3a36994"
    },
    price: 4500,
    location: "Udaipur",
    country: "India"
  },
  {
    title: "Cozy Beachfront Cottage",
    description: "Escape to this charming beachfront cottage for a relaxing getaway.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
    },
    price: 1500,
    location: "Goa",
    country: "India"
  },
  {
    title: "Modern Loft in City Center",
    description: "Stay in the heart of the city in this stylish modern loft.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688"
    },
    price: 2500,
    location: "Mumbai",
    country: "India"
  },
  {
    title: "Mountain View Cabin",
    description: "Enjoy peaceful mountain views in this cozy wooden cabin.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
    },
    price: 1800,
    location: "Manali",
    country: "India"
  },
  {
    title: "Luxury Villa with Pool",
    description: "Experience luxury in this villa with a private pool.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1568605114967-8130f3a36994"
    },
    price: 5000,
    location: "Jaipur",
    country: "India"
  },
  {
    title: "Budget Friendly Room",
    description: "Affordable and comfortable stay for budget travelers.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1554995207-c18c203602cb"
    },
    price: 800,
    location: "Bhopal",
    country: "India"
  },
  {
    title: "Lake Side House",
    description: "Relax with beautiful lake views and peaceful surroundings.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1505691723518-36a5ac3be353"
    },
    price: 2200,
    location: "Udaipur",
    country: "India"
  },

  {
  title: "Student PG Near University",
  description: "Affordable PG with WiFi, study table and meals included.",
  image: {
    filename: "listingimage",
    url: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5"
  },
  price: 450,
  location: "Delhi",
  country: "India",
  studentFriendly: true
},
{
  title: "Boys Hostel Room",
  description: "Shared hostel room for students near engineering college.",
  image: {
    filename: "listingimage",
    url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
  },
  price: 350,
  location: "Bhopal",
  country: "India",
  studentFriendly: true
},
{
  title: "Girls PG Accommodation",
  description: "Safe and secure girls PG with CCTV and WiFi.",
  image: {
    filename: "listingimage",
    url: "https://images.unsplash.com/photo-1484154218962-a197022b5858"
  },
  price: 500,
  location: "Indore",
  country: "India",
  studentFriendly: true
},
{
  title: "College Area Rental Room",
  description: "Private room within walking distance of campus.",
  image: {
    filename: "listingimage",
    url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
  },
  price: 600,
  location: "Pune",
  country: "India",
  studentFriendly: true
},
{
  title: "Budget Student Apartment",
  description: "Low-cost apartment perfect for students and interns.",
  image: {
    filename: "listingimage",
    url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267"
  },
  price: 700,
  location: "Bangalore",
  country: "India",
  studentFriendly: true
},
{
  title: "Student PG Near University",
  description: "Affordable PG with WiFi and study desk.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5" },
  price: 450,
  location: "Indore",
  country: "India",
  studentFriendly: true
},
{
  title: "High-Speed WiFi Apartment",
  description: "Perfect for online classes and remote work.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85" },
  price: 1200,
  location: "Bangalore",
  country: "India",
  wifi: true
},
{
  title: "Quiet Study Room Stay",
  description: "Dedicated study room and peaceful environment.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1497366754035-f200968a6e72" },
  price: 900,
  location: "Pune",
  country: "India",
  studySpace: true
},
{
  title: "PG With Meals Included",
  description: "Breakfast and dinner included.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1554995207-c18c203602cb" },
  price: 700,
  location: "Bhopal",
  country: "India",
  mealsIncluded: true
},
{
  title: "Room Opposite Engineering College",
  description: "Just 2 minutes walk from campus.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267" },
  price: 800,
  location: "Jabalpur",
  country: "India",
  nearCollege: true
},
{
  title: "Metro Connected Hostel",
  description: "Metro station and bus stand nearby.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688" },
  price: 950,
  location: "Delhi",
  country: "India",
  transport: true
},
{
  title: "Riverside Camping Site",
  description: "Camping tents beside the river.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" },
  price: 1200,
  location: "Rishikesh",
  country: "India",
  category: "camping"
},
{
  title: "Organic Farm Stay",
  description: "Experience village life and farming.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1505691938895-1758d7feb511" },
  price: 1400,
  location: "Nashik",
  country: "India",
  category: "farm"
},
{
  title: "Luxury Houseboat",
  description: "Stay on a beautiful floating houseboat.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e" },
  price: 3500,
  location: "Kerala",
  country: "India",
  category: "boat"
},
{
  title: "Student PG Near IIT Delhi",
  description: "Affordable student stay",
  price: 600,
  location: "Delhi",
  country: "India",
  studentFriendly: true,
  category: "PG"
},
{
  title: "Student PG Near University",
  description: "Affordable PG with WiFi and study desk.",
  image: {
    filename: "listingimage",
    url: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5"
  },
  price: 450,
  location: "Indore",
  country: "India",
  studentFriendly: true,
  category: "PG"
},

{
  title: "Boys Hostel Near Campus",
  description: "Walking distance from engineering college.",
  image: {
    filename: "listingimage",
    url: "https://images.unsplash.com/photo-1554995207-c18c203602cb"
  },
  price: 500,
  location: "Bhopal",
  country: "India",
  studentFriendly: true,
  category: "Hostel"
},

{
  title: "Girls PG with Meals",
  description: "Safe accommodation with breakfast and dinner.",
  image: {
    filename: "listingimage",
    url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
  },
  price: 700,
  location: "Pune",
  country: "India",
  studentFriendly: true,
  category: "PG"
},

{
  title: "Luxury Penthouse",
  description: "Premium stay with skyline views.",
  image: {
    filename: "listingimage",
    url: "https://images.unsplash.com/photo-1507089947367-19c1da9775ae"
  },
  price: 7000,
  location: "Bangalore",
  country: "India",
  category: "Luxury"
},

{
  title: "Mountain View Cabin",
  description: "Beautiful cabin in the mountains.",
  image: {
    filename: "listingimage",
    url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
  },
  price: 2500,
  location: "Manali",
  country: "India",
  category: "Mountain"
},

{
  title: "Riverside Camping Site",
  description: "Adventure camping near the river.",
  image: {
    filename: "listingimage",
    url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
  },
  price: 1200,
  location: "Rishikesh",
  country: "India",
  category: "Camping"
},

{
  title: "Organic Farm Stay",
  description: "Experience life on a real farm.",
  image: {
    filename: "listingimage",
    url: "https://images.unsplash.com/photo-1505691938895-1758d7feb511"
  },
  price: 1400,
  location: "Nashik",
  country: "India",
  category: "Farms"
},

{
  title: "Budget Student Room",
  description: "Perfect for students on a budget.",
  image: {
    filename: "listingimage",
    url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267"
  },
  price: 350,
  location: "Jabalpur",
  country: "India",
  studentFriendly: true,
  category: "Budget"
},

{
  title: "Modern City Apartment",
  description: "Fully furnished apartment in city center.",
  image: {
    filename: "listingimage",
    url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688"
  },
  price: 2800,
  location: "Mumbai",
  country: "India",
  category: "Apartment"
},

{
  title: "Lake View Luxury Villa",
  description: "Luxury villa overlooking the lake.",
  image: {
    filename: "listingimage",
    url: "https://images.unsplash.com/photo-1568605114967-8130f3a36994"
  },
  price: 5500,
  location: "Udaipur",
  country: "India",
  category: "Luxury"
}
];

module.exports = { data: sampleListings };
