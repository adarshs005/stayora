const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: String,
    image: {
        url: String,
        filename: String,
    },
    price: Number,
    location: String,
    country: String,

    studentFriendly: {
        type: Boolean,
        default: false,
    },

    category: {
    type: String,
    enum: [
      "Trending",
      "Rooms",
      "Student",
      "Cities",
      "Mountain",
      "Camping",
      "Farms",
      "Luxury",
      "PG",
      "Hostel",
      "Apartment",
      "Budget"
    ],
    default: "Rooms",
  },

    reviews: [
        {
            type: Schema.Types.ObjectId,
            ref: "Review",
        },
    ],
    owner: {
        type: Schema.Types.ObjectId,
        ref: "User",
    },
    studentFriendly: {
    type: Boolean,
    default: false
},
wifi: {
    type: Boolean,
    default: false
},
studySpace: {
    type: Boolean,
    default: false
},
mealsIncluded: {
    type: Boolean,
    default: false
},
nearCollege: {
    type: Boolean,
    default: false
},
transport: {
    type: Boolean,
    default: false
},
category: String,
});


listingSchema.post("findOneAndDelete", async (listing) => {
    if(listing) {
        await Review.deleteMany({_id : {$in: listing.reviews}});
    }
    });
    
const Listing = mongoose.model("Listing",listingSchema);
module.exports = Listing;