const Property = require("../models/Property");
const RentalRequest = require("../models/RentalRequest");
const Booking = require("../models/Booking");

// OWNER DASHBOARD
const getOwnerDashboard = async (req, res) => {
  try {
    // GET LOGGED-IN OWNER ID
    const ownerId =
      req.user?.id ||
      req.user?._id ||
      req.user?.userId;
    if (!ownerId) {
      return res.status(401).json({
        success: false,
        message: "Owner ID not found in token",
      });
    }
    // GET ALL OWNER PROPERTIES
    const allProperties = await Property.find({
      owner: ownerId,
    })
      .sort({ createdAt: -1 })
      .lean();

    // DASHBOARD SHOWS LATEST 4 PROPERTIES
    const properties = allProperties.slice(0, 4);
    // TOTAL PROPERTIES
    const totalProperties = properties.length;
    // ACTIVE LISTINGS
    const activeListings = properties.filter(
      (property) =>
        property.status === "available"
    ).length;
    // GET ALL RENTAL REQUESTS
    const rentalRequests =
      await RentalRequest.find({
        owner: ownerId,
      })
        .populate(
          "property",
          "title location rent status"
        )
        .sort({ createdAt: -1 })
        .lean();

    // ==========================================
    // DASHBOARD PROPERTY IDs
    const dashboardPropertyIds =
      properties.map((property) =>
        property._id.toString()
      );

    // ==========================================
    // RENTAL REQUESTS FOR DASHBOARD PROPERTIES
    // ==========================================

    const dashboardRentalRequests =
      rentalRequests.filter((request) => {
        if (!request.property?._id) {
          return false;
        }

        return dashboardPropertyIds.includes(
          request.property._id.toString()
        );
      });

    // ==========================================
    // TOTAL RENTAL REQUESTS
    // ==========================================

    const totalRentalRequests =
      dashboardRentalRequests.length;

    // ==========================================
    // PENDING REQUESTS
    // ==========================================

    const pendingRequests =
      dashboardRentalRequests.filter(
        (request) =>
          request.status === "pending"
      ).length;

    // ==========================================
    // GET OWNER BOOKINGS
    // ==========================================

    const bookings = await Booking.find({
      owner: ownerId,
    })
      .populate(
        "property",
        "title location rent status"
      )
      .sort({ visitDate: 1 })
      .lean();

    // ==========================================
    // BOOKINGS FOR DASHBOARD PROPERTIES
    // ==========================================

    const dashboardBookings =
      bookings.filter((booking) => {
        if (!booking.property?._id) {
          return false;
        }

        return dashboardPropertyIds.includes(
          booking.property._id.toString()
        );
      });

    // ==========================================
    // BOOKED VISITS
    // Only confirmed property visits
    // ==========================================

    const bookedVisits =
      dashboardBookings.filter(
        (booking) =>
          booking.bookingType ===
            "property_visit" &&
          booking.status === "confirmed"
      ).length;

    // ==========================================
    // UPCOMING VISITS
    //
    // 1. Approved rental requests
    //    with future move-in date
    //
    // 2. Pending/confirmed property visits
    //    with future visit date
    //
    // Both are counted.
    // ==========================================

    const now = new Date();

    // ------------------------------------------
    // APPROVED RENTAL REQUESTS
    // ------------------------------------------

    const upcomingRentalRequests =
      dashboardRentalRequests.filter(
        (request) =>
          request.status === "approved" &&
          request.moveInDate &&
          new Date(request.moveInDate) >= now
      );

    // ------------------------------------------
    // ACTUAL PROPERTY VISIT BOOKINGS
    // ------------------------------------------

    const upcomingPropertyVisits =
      dashboardBookings.filter(
        (booking) =>
          booking.bookingType ===
            "property_visit" &&
          ["pending", "confirmed"].includes(
            booking.status
          ) &&
          booking.visitDate &&
          new Date(booking.visitDate) >= now
      );

    // ------------------------------------------
    // FINAL UPCOMING VISITS COUNT
    // ------------------------------------------

    const upcomingVisits =
      upcomingRentalRequests.length +
      upcomingPropertyVisits.length;

    // ==========================================
    // PROPERTY REQUEST COUNTS
    // ==========================================

    const requestCountMap = {};

    dashboardRentalRequests.forEach(
      (request) => {
        if (request.property?._id) {
          const propertyId =
            request.property._id.toString();

          requestCountMap[propertyId] =
            (requestCountMap[propertyId] || 0) + 1;
        }
      }
    );

    // ==========================================
    // FORMAT PROPERTIES
    // ==========================================

    const dashboardProperties =
      properties.map((property) => ({
        _id: property._id,

        title: property.title,

        location: property.location,

        city: property.city,

        rent: property.rent,

        status:
          property.status === "available"
            ? "Active"
            : property.status === "rented"
            ? "Rented"
            : "Pending",

        requests:
          requestCountMap[
            property._id.toString()
          ] || 0,

        images: property.images || [],
      }));

    // ==========================================
    // RESPONSE
    // ==========================================

    return res.status(200).json({
      success: true,

      stats: {
        totalProperties,

        activeListings,

        rentalRequests:
          totalRentalRequests,

        bookedVisits,

        pendingRequests,

        upcomingVisits,
      },

      properties:
        dashboardProperties,
    });

  } catch (error) {
    console.error(
      "Owner Dashboard Error:",
      error
    );

    return res.status(500).json({
      success: false,

      message:
        "Unable to load owner dashboard",

      error: error.message,
    });
  }
};

module.exports = {
  getOwnerDashboard,
};