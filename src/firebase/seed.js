import { db } from "./config";
import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc } from "firebase/firestore";

const trips = [
    {
        name: "Swiss Alps Adventure",
        destination: "Switzerland",
        price: 1200,
        duration: "7 Days",
        image: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?auto=format&fit=crop&w=1920&q=80",
        description: "Experience the magic of the Swiss Alps. From snow-capped peaks to pristine lakes, this journey takes you through the heart of Europe's most beautiful mountain range.",
        highlights: ["Skiing in Zermatt", "Lake Geneva Boat Tour", "Scenic Train Ride", "Swiss Fondue Dinner"],
        rating: 4.9,
        reviews: 120
    },
    {
        name: "Amalfi Coast Dream",
        destination: "Italy",
        price: 950,
        duration: "5 Days",
        image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80",
        description: "Explore the picturesque coastal towns of Amalfi, Positano, and Ravello. Enjoy lemon groves, stunning sea views, and world-class Italian cuisine.",
        highlights: ["Private Boat Tour", "Hiking Path of Gods", "Limoncello Tasting", "Sunset in Positano"],
        rating: 4.8,
        reviews: 85
    },
    {
        name: "Tokyo City Lights",
        destination: "Japan",
        price: 1500,
        duration: "6 Days",
        image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80",
        description: "Discover the perfect blend of ancient tradition and futuristic technology. From neon-lit streets to serene temples.",
        highlights: ["Shibuya Crossing", "Sushi Workshop", "Meiji Jingu Shrine", "Robotic Cafe"],
        rating: 4.9,
        reviews: 210
    },
    {
        name: "Bali Tropical Paradise",
        destination: "Indonesia",
        price: 800,
        duration: "8 Days",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
        description: "Relax in the lush jungles and volcanic beaches of Bali. A spiritual and scenic journey.",
        highlights: ["Ubud Rice Terraces", "Surfing in Canggu", "Mount Batur Trek", "Monkey Forest"],
        rating: 4.7,
        reviews: 150
    },
    {
        name: "Paris Romance",
        destination: "France",
        price: 1100,
        duration: "4 Days",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
        description: "The City of Light awaits. Walk along the Seine and visit world-class museums.",
        highlights: ["Eiffel Tower Picnic", "Louvre Guided Tour", "Montmartre Artist Colony", "Seine Dinner Cruise"],
        rating: 4.6,
        reviews: 320
    },
    {
        name: "Iceland Northern Lights",
        destination: "Iceland",
        price: 1800,
        duration: "6 Days",
        image: "https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=800&q=80",
        description: "Witness the spectacular Aurora Borealis and explore the land of fire and ice.",
        highlights: ["Blue Lagoon Spa", "Golden Circle Tour", "Northern Lights Chase", "Black Sand Beach"],
        rating: 4.9,
        reviews: 95
    },
    {
        name: "Santorini Sunset Escapade",
        destination: "Greece",
        price: 1050,
        duration: "5 Days",
        image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80",
        description: "Whitewashed buildings, blue domes, and the most beautiful sunsets in the world.",
        highlights: ["Oia Sunset View", "Volcano Boat Trip", "Wine Tasting", "Fira to Oia Hike"],
        rating: 4.8,
        reviews: 180
    },
    {
        name: "New York Urban Jungle",
        destination: "USA",
        price: 1300,
        duration: "5 Days",
        image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80",
        description: "Experience the energy of the Big Apple. From Broadway to Central Park.",
        highlights: ["Times Square", "Empire State Building", "Statue of Liberty", "Central Park Bike Tour"],
        rating: 4.5,
        reviews: 450
    },
    {
        name: "Pyramids of Giza Expedition",
        destination: "Egypt",
        price: 900,
        duration: "4 Days",
        image: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=800&q=80",
        description: "Step back in time and witness the only remaining Wonder of the Ancient World.",
        highlights: ["Great Pyramid Tour", "Sphinx Visit", "Nile River Cruise", "Egyptian Museum"],
        rating: 4.7,
        reviews: 230
    },
    {
        name: "Machu Picchu Trek",
        destination: "Peru",
        price: 1400,
        duration: "10 Days",
        image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=800&q=80",
        description: "Hike the Inca Trail to the lost city of the Incas. A bucket-list adventure.",
        highlights: ["Inca Trail Hiking", "Cusco City Tour", "Machu Picchu Sunrise", "Sacred Valley"],
        rating: 4.9,
        reviews: 140
    },
    {
        name: "Great Barrier Reef Diving",
        destination: "Australia",
        price: 1600,
        duration: "7 Days",
        image: "https://images.unsplash.com/photo-1582967788606-a171c1080cb0?auto=format&fit=crop&w=800&q=80",
        description: "Dive into the world's largest coral reef system. A vibrant underwater world.",
        highlights: ["Scuba Diving", "Snorkeling", "Helicopter Flight", "Whitehaven Beach"],
        rating: 4.8,
        reviews: 110
    }
];

export const seedTrips = async () => {
    const tripsCol = collection(db, "trips");
    const snapshot = await getDocs(tripsCol);

    if (snapshot.empty) {
        console.log("Seeding trips to Firestore...");
        for (const trip of trips) {
            await addDoc(tripsCol, trip);
        }
        console.log("Seeding complete!");
    } else {
        // Cleanup duplicates based on trip name
        console.log("Checking for and removing duplicate trips...");
        const existingDocs = snapshot.docs;
        const seenNames = new Set();
        const docsToDelete = [];
        const uniqueDocs = [];

        existingDocs.forEach(docSnap => {
            const name = docSnap.data().name;
            if (seenNames.has(name)) {
                docsToDelete.push(docSnap.id);
            } else {
                seenNames.add(name);
                uniqueDocs.push(docSnap);
            }
        });

        // Execute deletions
        for (const id of docsToDelete) {
            await deleteDoc(doc(db, "trips", id));
        }

        if (docsToDelete.length > 0) {
            console.log(`Removed ${docsToDelete.length} duplicate trips.`);
        }

        // Sync logic to ensure existing trips have the latest details (like Swiss photo)
        console.log("Synchronizing unique trips with latest data...");
        for (const trip of trips) {
            const existing = uniqueDocs.find(d => d.data().name === trip.name);
            if (existing) {
                const docRef = doc(db, "trips", existing.id);
                // Update image or other details if they differ from the hardcoded list
                if (existing.data().image !== trip.image) {
                    await updateDoc(docRef, { image: trip.image });
                }
            } else {
                // Add if missing
                await addDoc(tripsCol, trip);
            }
        }
        console.log("Synchronization complete!");
    }
};
