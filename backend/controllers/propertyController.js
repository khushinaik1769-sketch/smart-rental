const Property = require("../models/Property");

// ADD PROPERTY
const addProperty = async (req, res) => {
  try {
    const {
      title,
      description,
      propertyType,
      rent,
      deposit,
      location,
      city,
      bedrooms,
      bathrooms,
      area,
      furnished,
      amenities,
      images,
    } = req.body;

    if (
      !title ||
      !description ||
      !propertyType ||
      !rent ||
      !location ||
      !city
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required property fields",
      });
    }

    const property = await Property.create({
      title,
      description,
      propertyType,
      rent,
      deposit,
      location,
      city,
      bedrooms,
      bathrooms,
      area,
      furnished,
      amenities: amenities || [],
      images: images || [],

      // Owner ID from JWT
      owner: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Property added successfully",
      property,
    });
  } catch (error) {
    console.error("Add Property Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// ==========================================
// GET ALL PROPERTIES
// ==========================================

const getAllProperties = async (req, res) => {
  try {
    const properties = await Property.find()
      .populate("owner", "name email phone")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: properties.length,
      properties,
    });
  } catch (error) {
    console.error("Get Properties Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// ==========================================
// GET OWNER PROPERTIES
// ==========================================

const getOwnerProperties = async (req, res) => {
  try {
    const properties = await Property.find({
      owner: req.user.id,
    })
      .populate("owner", "name email phone")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: properties.length,
      properties,
    });
  } catch (error) {
    console.error(
      "Get Owner Properties Error:",
      error.message
    );

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// ==========================================
// GET SINGLE PROPERTY
// ==========================================

const getPropertyById = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id)
      .populate("owner", "name email phone");

    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Property not found",
      });
    }

    res.status(200).json({
      success: true,
      property,
    });
  } catch (error) {
    console.error(
      "Get Property Error:",
      error.message
    );

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// ==========================================
// UPDATE PROPERTY
// ==========================================

const updateProperty = async (req, res) => {
  try {
    const property = await Property.findById(
      req.params.id
    );

    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Property not found",
      });
    }

    if (
      property.owner.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message:
          "You are not allowed to update this property",
      });
    }

    const updatedProperty =
      await Property.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
          runValidators: true,
        }
      ).populate(
        "owner",
        "name email phone"
      );

    res.status(200).json({
      success: true,
      message: "Property updated successfully",
      property: updatedProperty,
    });
  } catch (error) {
    console.error(
      "Update Property Error:",
      error.message
    );

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// ==========================================
// DELETE PROPERTY
// ==========================================

const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findById(
      req.params.id
    );

    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Property not found",
      });
    }

    if (
      property.owner.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message:
          "You are not allowed to delete this property",
      });
    }

    await Property.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({
      success: true,
      message: "Property deleted successfully",
    });
  } catch (error) {
    console.error(
      "Delete Property Error:",
      error.message
    );

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// ==========================================
// SEARCH & FILTER PROPERTIES
// ==========================================

const searchProperties = async (req, res) => {
  try {
    const {
      search,
      city,
      propertyType,
      minRent,
      maxRent,
      bedrooms,
      furnished,
    } = req.query;

    const filter = {};

    if (search) {
      filter.$or = [
        {
          title: {
            $regex: search,
            $options: "i",
          },
        },
        {
          location: {
            $regex: search,
            $options: "i",
          },
        },
        {
          city: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    if (city) {
      filter.city = {
        $regex: city,
        $options: "i",
      };
    }

    if (propertyType) {
      filter.propertyType = propertyType;
    }

    if (minRent || maxRent) {
      filter.rent = {};

      if (minRent) {
        filter.rent.$gte = Number(minRent);
      }

      if (maxRent) {
        filter.rent.$lte = Number(maxRent);
      }
    }

    if (bedrooms) {
      filter.bedrooms = Number(bedrooms);
    }

    if (furnished) {
      filter.furnished = furnished;
    }

    const properties = await Property.find(filter)
      .populate("owner", "name email phone")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: properties.length,
      properties,
    });
  } catch (error) {
    console.error(
      "Search Property Error:",
      error.message
    );

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// ==========================================
// EXPORTS
// ==========================================

module.exports = {
  addProperty,
  getAllProperties,
  getOwnerProperties,
  getPropertyById,
  updateProperty,
  deleteProperty,
  searchProperties,
};