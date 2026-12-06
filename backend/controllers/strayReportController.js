import StrayReport from "../models/strayReport.js";

// 1. Add New Stray Animal Report
export const addStrayReport = async (req, res, next) => {
  try {
    const {
      animalCategory,
      animalType,
      otherAnimalType,
      animalCount,
      gender,
      estimatedAge,
      animalCondition,
      rescueReasons,
      priority,
      photos,
      location,
      address,
      locationDescription,
      isAggressive,
      isStillThere,
      previousHelp,
      additionalDetails,
      isAnonymous,
      reporterName,
      reporterPhone,
      reporterEmail,
    } = req.body;

    if (animalType === "Other" && !otherAnimalType?.trim()) {
      return res.status(400).json({
        message: "Please specify the animal type when selecting Other",
      });
    }

    const resolvedCategory =
      animalCategory ||
      (["Dog", "Cat", "Bird", "Other"].includes(animalType)
        ? animalType
        : undefined);

    const resolvedAnimalType =
      animalType === "Other" ? otherAnimalType.trim() : animalType;

    const anonymous = Boolean(isAnonymous);

    const report = await StrayReport.create({
      animalCategory: resolvedCategory,
      animalType: resolvedAnimalType,
      otherAnimalType: otherAnimalType?.trim(),
      animalCount,
      gender,
      estimatedAge,
      animalCondition,
      rescueReasons,
      priority,
      photos,
      location,
      address,
      locationDescription,
      isAggressive,
      isStillThere,
      previousHelp,
      additionalDetails,
      isAnonymous: anonymous,
      reporterName: anonymous ? undefined : reporterName,
      reporterPhone: anonymous ? undefined : reporterPhone,
      reporterEmail: anonymous ? undefined : reporterEmail,
      owner: req.owner._id,
    });

    return res.status(201).json({
      message: "Stray animal report submitted successfully",
      data: report,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: error.message,
      });
    }
    next(error);
  }
};

// 2. Get All Stray Animal Reports
export const getAllStrayReports = async (req, res, next) => {
  try {
    const filter = req.query.mine === "true" ? { owner: req.owner._id } : {};

    const reports = await StrayReport.find(filter)
      .populate("owner", "fullname username")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Stray animal reports retrieved successfully",
      count: reports.length,
      data: reports,
    });
  } catch (error) {
    next(error);
  }
};
