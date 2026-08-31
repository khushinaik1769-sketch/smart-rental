const RentalRequest = require("../models/RentalRequest");
const Property = require("../models/Property");

//  ADDED FOR AUTOMATIC BOOKING
const Booking = require("../models/Booking");
// CREATE RENTAL REQUEST - TENANT
const createRentalRequest = async (req, res) => {
  try {
    const { propertyId } = req.params;
    const {
      message,
      moveInDate,
    } = req.body;

    // CHECK USER
    
    if (!req.user || !req.user.id) {
      return res.status(401).json({
        success: false,
        message: "User authentication required",
      });
    }

    
    // ONLY TENANT
  
    if (req.user.role !== "tenant") {
      return res.status(403).json({
        success: false,
        message:
          "Only tenants can send rental requests",
      });
    }

    // CHECK MOVE-IN DATE
    if (!moveInDate) {
      return res.status(400).json({
        success: false,
        message: "Move-in date is required",
      });
    }
    // CHECK PROPERTY
    const property =
      await Property.findById(propertyId);
    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Property not found",
      });
    }


    // CHECK PROPERTY AVAILABILITY
    if (property.status === "rented") {
      return res.status(400).json({
        success: false,
        message:
          "This property is already rented",
      });
    }
    // CHECK DUPLICATE REQUEST
    const existingRequest =
      await RentalRequest.findOne({
        tenant: req.user.id,
        property: propertyId,
      });

    if (existingRequest) {
      return res.status(400).json({
        success: false,
        message:
          "Rental request already sent for this property",
      });
    }

  
    // CREATE REQUEST 
    const request =
      await RentalRequest.create({
        tenant: req.user.id,

        owner: property.owner,

        property: propertyId,

        moveInDate: new Date(
          moveInDate
        ),

        message:
          message?.trim() || "",

        status: "pending",
      });

    // ==========================================
    // POPULATE DATA
    // ==========================================

    const populatedRequest =
      await RentalRequest.findById(
        request._id
      )
        .populate(
          "tenant",
          "name email phone"
        )
        .populate(
          "owner",
          "name email phone"
        )
        .populate("property");

    // ==========================================
    // RESPONSE
    // ==========================================

    return res.status(201).json({
      success: true,
      message:
        "Rental request sent successfully",
      request: populatedRequest,
    });

  } catch (error) {
    console.error(
      "Create Rental Request Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "Unable to create rental request",
    });
  }
};

// ==========================================
// GET OWNER REQUESTS
// ==========================================

const getOwnerRequests = async (
  req,
  res
) => {
  try {
    // ==========================================
    // ONLY OWNER
    // ==========================================

    if (
      !req.user ||
      req.user.role !== "owner"
    ) {
      return res.status(403).json({
        success: false,
        message:
          "Only owners can view rental requests",
      });
    }

    // ==========================================
    // GET REQUESTS
    // ==========================================

    const requests =
      await RentalRequest.find({
        owner: req.user.id,
      })
        .populate(
          "tenant",
          "name email phone"
        )
        .populate("property")
        .sort({
          createdAt: -1,
        });

    // ==========================================
    // RESPONSE
    // ==========================================

    return res.status(200).json({
      success: true,
      count: requests.length,
      requests,
    });

  } catch (error) {
    console.error(
      "Get Owner Requests Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "Unable to get owner requests",
    });
  }
};

// ==========================================
// GET TENANT REQUESTS
// ==========================================

const getTenantRequests = async (
  req,
  res
) => {
  try {
    // ==========================================
    // ONLY TENANT
    // ==========================================

    if (
      !req.user ||
      req.user.role !== "tenant"
    ) {
      return res.status(403).json({
        success: false,
        message:
          "Only tenants can view their requests",
      });
    }

    // ==========================================
    // GET REQUESTS
    // ==========================================

    const requests =
      await RentalRequest.find({
        tenant: req.user.id,
      })
        .populate(
          "owner",
          "name email phone"
        )
        .populate("property")
        .sort({
          createdAt: -1,
        });

    // ==========================================
    // RESPONSE
    // ==========================================

    return res.status(200).json({
      success: true,
      count: requests.length,
      requests,
    });

  } catch (error) {
    console.error(
      "Get Tenant Requests Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "Unable to get tenant requests",
    });
  }
};

// ==========================================
// APPROVE RENTAL REQUEST - OWNER
// ==========================================

const acceptRentalRequest = async (
  req,
  res
) => {
  try {
    // ==========================================
    // ONLY OWNER
    // ==========================================

    if (
      !req.user ||
      req.user.role !== "owner"
    ) {
      return res.status(403).json({
        success: false,
        message:
          "Only owners can approve requests",
      });
    }

    // ==========================================
    // FIND REQUEST
    // ==========================================

    const request =
      await RentalRequest.findById(
        req.params.id
      );

    if (!request) {
      return res.status(404).json({
        success: false,
        message:
          "Rental request not found",
      });
    }

    // ==========================================
    // CHECK REQUEST OWNER
    // ==========================================

    if (
      request.owner.toString() !==
      req.user.id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message:
          "You are not allowed to approve this request",
      });
    }

    // ==========================================
    // CHECK STATUS
    // ==========================================

    if (request.status !== "pending") {
      return res.status(400).json({
        success: false,
        message:
          "This request has already been processed",
      });
    }

    // ==========================================
    // APPROVE RENTAL REQUEST
    // ==========================================

    request.status = "approved";

    await request.save();

    // ==========================================
    // GET PROPERTY
    // ==========================================

    const property =
      await Property.findById(
        request.property
      );

    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Property not found",
      });
    }

    // ==========================================
    // CHECK IF BOOKING ALREADY EXISTS
    // ==========================================

    const existingBooking =
      await Booking.findOne({
        rentalRequest: request._id,
      });

    let booking;

    // ==========================================
    // CREATE AUTOMATIC BOOKING
    // ==========================================

    if (!existingBooking) {
      booking =
        await Booking.create({
          tenant: request.tenant,

          owner: request.owner,

          property: request.property,

          rentalRequest: request._id,

          bookingType: "rental",

          // Tenant selected move-in date
          visitDate: request.moveInDate,

          // Rental booking does not need
          // property visit time
          visitTime: "Move-in Date",

          monthlyRent: property.rent,

          notes:
            request.message || "",

          // Owner approved
          status: "confirmed",
        });
    } else {
      booking = existingBooking;
    }

    // ==========================================
    // POPULATE UPDATED REQUEST
    // ==========================================

    const updatedRequest =
      await RentalRequest.findById(
        request._id
      )
        .populate(
          "tenant",
          "name email phone"
        )
        .populate(
          "owner",
          "name email phone"
        )
        .populate("property");

    // ==========================================
    // POPULATE BOOKING
    // ==========================================

    const populatedBooking =
      await Booking.findById(
        booking._id
      )
        .populate("property")
        .populate(
          "owner",
          "name email phone"
        )
        .populate(
          "tenant",
          "name email phone"
        )
        .populate(
          "rentalRequest"
        );

    // ==========================================
    // RESPONSE
    // ==========================================

    return res.status(200).json({
      success: true,

      message:
        "Rental request approved and booking created successfully",

      request: updatedRequest,

      booking: populatedBooking,
    });

  } catch (error) {
    console.error(
      "Approve Rental Request Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "Unable to approve rental request",
    });
  }
};

// ==========================================
// REJECT RENTAL REQUEST - OWNER
// ==========================================

const rejectRentalRequest = async (
  req,
  res
) => {
  try {
    // ==========================================
    // ONLY OWNER
    // ==========================================

    if (
      !req.user ||
      req.user.role !== "owner"
    ) {
      return res.status(403).json({
        success: false,
        message:
          "Only owners can reject requests",
      });
    }

    // ==========================================
    // FIND REQUEST
    // ==========================================

    const request =
      await RentalRequest.findById(
        req.params.id
      );

    if (!request) {
      return res.status(404).json({
        success: false,
        message:
          "Rental request not found",
      });
    }

    // ==========================================
    // CHECK REQUEST OWNER
    // ==========================================

    if (
      request.owner.toString() !==
      req.user.id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message:
          "You are not allowed to reject this request",
      });
    }

    // ==========================================
    // CHECK STATUS
    // ==========================================

    if (request.status !== "pending") {
      return res.status(400).json({
        success: false,
        message:
          "This request has already been processed",
      });
    }

    // ==========================================
    // REJECT
    // ==========================================

    request.status = "rejected";

    await request.save();

    // ==========================================
    // POPULATE UPDATED REQUEST
    // ==========================================

    const updatedRequest =
      await RentalRequest.findById(
        request._id
      )
        .populate(
          "tenant",
          "name email phone"
        )
        .populate(
          "owner",
          "name email phone"
        )
        .populate("property");

    // ==========================================
    // RESPONSE
    // ==========================================

    return res.status(200).json({
      success: true,
      message:
        "Rental request rejected successfully",
      request: updatedRequest,
    });

  } catch (error) {
    console.error(
      "Reject Rental Request Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "Unable to reject rental request",
    });
  }
};

// ==========================================
// EXPORT
// ==========================================

module.exports = {
  createRentalRequest,
  getOwnerRequests,
  getTenantRequests,
  acceptRentalRequest,
  rejectRentalRequest,
};