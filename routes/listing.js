const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const {isLoggedIn, isOwner, validateListing} = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer  = require('multer');
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage });
router
  .route("/")
  .get( wrapAsync(listingController.index))
  .post(isLoggedIn, upload.single("listing[image]"),wrapAsync(listingController.createListing)
   ); 

router.get("/student", async (req, res) => {
    const listings = await Listing.find({
        studentFriendly: true,
    });

    res.render("listings/index", {
        allListings: listings,
    });
});   
       // new ro
router.get("/new", isLoggedIn, listingController.renderNewForm);

router.route("/:id")
   .get( wrapAsync(listingController.showListing))
   .put(isLoggedIn, isOwner, upload.single("listing[image]"), validateListing,wrapAsync(listingController.updateListing))
   .delete(isLoggedIn, isOwner, wrapAsync(listingController.destroyListing));

//Edit ROute
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingController.renderEditFrom));

router.get(
  "/filter/:category",
  wrapAsync(listingController.filterListings)
);

module.exports = router;