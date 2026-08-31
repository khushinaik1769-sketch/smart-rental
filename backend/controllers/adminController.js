const User = require("../models/User");
const Property = require("../models/Property");
const Booking = require("../models/Booking");

// ADMIN DASHBOARD
const getAdminDashboard = async (req, res) => {
  try {
    const [
      totalUsers,
      totalProperties,
      totalBookings,
      pendingBookings,
      totalTenants,
      totalOwners,
    ] = await Promise.all([
      User.countDocuments(),
      Property.countDocuments(),
      Booking.countDocuments(),
      Booking.countDocuments({
        status: "pending",
      }),
      User.countDocuments({
        role: "tenant",
      }),
      User.countDocuments({
        role: "owner",
      }),
    ]);
    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalProperties,
        totalBookings,
        pendingBookings,
        totalTenants,
        totalOwners,
      },
    });
  } catch (error) {
    console.error(
      "Admin Dashboard Error:",
      error
    );
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// GET ALL USERS
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("-password -otp -otpExpiry")
      .sort({
        createdAt: -1,
      });
    res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    console.error(
      "Get Users Error:",
      error
    );
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// GET ALL OWNERS
const getAllOwners = async (req, res) => {
  try {
    
    // Get all owners
    const owners = await User.find({
      role: "owner",
    })
      .select(
        "_id name email phone role isEmailVerified createdAt"
      )
      .sort({
        createdAt: -1,
      })
      .lean();
    // Get property count/details for each owner
    const ownersWithProperties =
      await Promise.all(
        owners.map(async (owner) => {
          const ownerProperties =
            await Property.find({
              owner: owner._id,
            })
     .select(
   "_id title city location rent status adminStatus propertyType images"
              )
              .sort({
          createdAt: -1,
      })
              .lean();

          return {
            ...owner,

            propertyCount:
              ownerProperties.length,

            properties:
              ownerProperties,
          };
        })
      );

    res.status(200).json({
      success: true,

      count:
        ownersWithProperties.length,

      owners:
        ownersWithProperties,
    });
  } catch (error) {
    console.error(
      "Get Owners Error:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// DELETE USER
// ======================================================

const deleteUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(
      userId
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.role === "admin") {
      return res.status(400).json({
        success: false,
        message:
          "Admin user cannot be deleted",
      });
    }

    await User.findByIdAndDelete(
      userId
    );

    res.status(200).json({
      success: true,
      message:
        "User deleted successfully",
    });
  } catch (error) {
    console.error(
      "Delete User Error:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// GET ALL PROPERTIES
// ======================================================

const getAllProperties = async (
  req,
  res
) => {
  try {
    const properties =
      await Property.find()
        .populate(
          "owner",
          "name email phone"
        )
        .sort({
          createdAt: -1,
        });

    res.status(200).json({
      success: true,
      count: properties.length,
      properties,
    });
  } catch (error) {
    console.error(
      "Get Admin Properties Error:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// APPROVE / REJECT PROPERTY
// ======================================================

const updatePropertyStatus = async (
  req,
  res
) => {
  try {
    const { propertyId } =
      req.params;

    const { status } = req.body;

    const allowedStatuses = [
      "approved",
      "rejected",
      "pending",
    ];

    if (
      !allowedStatuses.includes(status)
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid property status",
      });
    }

    const property =
      await Property.findById(
        propertyId
      );

    if (!property) {
      return res.status(404).json({
        success: false,
        message:
          "Property not found",
      });
    }

    property.adminStatus =
      status;

    // Approved property
    if (status === "approved") {
      property.status =
        "available";
    }

    // Rejected property
    if (status === "rejected") {
      property.status =
        "pending";
    }

    await property.save();

    res.status(200).json({
      success: true,
      message:
        `Property ${status} successfully`,
      property,
    });
  } catch (error) {
    console.error(
      "Update Property Status Error:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// DELETE PROPERTY
// ======================================================

const deleteProperty = async (
  req,
  res
) => {
  try {
    const { propertyId } =
      req.params;

    const property =
      await Property.findById(
        propertyId
      );

    if (!property) {
      return res.status(404).json({
        success: false,
        message:
          "Property not found",
      });
    }

    await Property.findByIdAndDelete(
      propertyId
    );

    res.status(200).json({
      success: true,
      message:
        "Property deleted successfully",
    });
  } catch (error) {
    console.error(
      "Delete Property Error:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// GET ALL BOOKINGS
// ======================================================

const getAllBookings = async (
  req,
  res
) => {
  try {
    const bookings =
      await Booking.find()
        .populate(
          "tenant",
          "name email phone"
        )
        .populate(
          "owner",
          "name email phone"
        )
        .populate(
          "property",
          "title city location rent"
        )
        .sort({
          createdAt: -1,
        });

    res.status(200).json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error(
      "Get Admin Bookings Error:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// UPDATE BOOKING STATUS
// ======================================================

const updateBookingStatus = async (
  req,
  res
) => {
  try {
    const { bookingId } =
      req.params;

    const { status } = req.body;

    const allowedStatuses = [
      "pending",
      "confirmed",
      "rejected",
      "cancelled",
    ];

    if (
      !allowedStatuses.includes(status)
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid booking status",
      });
    }

    const booking =
      await Booking.findById(
        bookingId
      );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message:
          "Booking not found",
      });
    }

    booking.status = status;

    await booking.save();

    const updatedBooking =
      await Booking.findById(
        bookingId
      )
        .populate(
          "tenant",
          "name email phone"
        )
        .populate(
          "owner",
          "name email phone"
        )
        .populate(
          "property",
          "title city location rent"
        );

    res.status(200).json({
      success: true,

      message:
        `Booking ${status} successfully`,

      booking: updatedBooking,
    });
  } catch (error) {
    console.error(
      "Update Booking Status Error:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// DELETE BOOKING
// ======================================================

const deleteBooking = async (
  req,
  res
) => {
  try {
    const { bookingId } =
      req.params;

    const booking =
      await Booking.findById(
        bookingId
      );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message:
          "Booking not found",
      });
    }

    await Booking.findByIdAndDelete(
      bookingId
    );

    res.status(200).json({
      success: true,
      message:
        "Booking deleted successfully",
    });
  } catch (error) {
    console.error(
      "Delete Booking Error:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// EXPORT
// ======================================================

module.exports = {
  getAdminDashboard,

  getAllUsers,
  getAllOwners,
  deleteUser,

  getAllProperties,
  updatePropertyStatus,
  deleteProperty,

  getAllBookings,
  updateBookingStatus,
  deleteBooking,
};