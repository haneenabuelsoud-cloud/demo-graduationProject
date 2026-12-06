import { Schema, model } from "mongoose";

const locationSchema = new Schema(
  {
    lat: {
      type: Number,
      required: [true, "Latitude is required"],
    },
    lng: {
      type: Number,
      required: [true, "Longitude is required"],
    },
  },
  { _id: false },
);

const photoSchema = new Schema(
  {
    name: {
      type: String,
      trim: true,
    },
    type: {
      type: String,
      trim: true,
    },
    url: {
      type: String,
      trim: true,
    },
  },
  { _id: false },
);

const strayReportSchema = new Schema(
  {
    animalCategory: {
      type: String,
      enum: ["Dog", "Cat", "Bird", "Other"],
    },

    animalType: {
      type: String,
      required: [true, "Animal type is required"],
      trim: true,
    },

    otherAnimalType: {
      type: String,
      trim: true,
    },

    animalCount: {
      type: Number,
      required: [true, "Number of animals is required"],
      min: [1, "Number of animals must be at least 1"],
      max: [100, "Number of animals cannot exceed 100"],
      default: 1,
    },

    gender: {
      type: String,
      enum: ["Unknown", "Male", "Female"],
      default: "Unknown",
    },

    estimatedAge: {
      type: String,
      enum: ["Unknown", "Baby", "Young", "Adult", "Senior"],
      default: "Unknown",
    },

    animalCondition: {
      type: String,
      enum: ["Healthy", "Injured", "Sick", "Weak", "Critical", "Unknown"],
      required: [true, "Animal condition is required"],
    },

    rescueReasons: {
      type: [
        {
          type: String,
          enum: [
            "Injured or Sick",
            "Abandoned",
            "Lost or Separated",
            "Trapped or Unable to Move",
            "Needs Food or Water",
            "In Danger",
            "Other",
          ],
        },
      ],
      validate: {
        validator: (value) => Array.isArray(value) && value.length > 0,
        message: "At least one rescue situation is required",
      },
    },

    priority: {
      type: String,
      enum: ["Low", "Medium", "High", "Emergency"],
      required: [true, "Priority level is required"],
    },

    photos: {
      type: [photoSchema],
      validate: {
        validator: (value) => !value || value.length <= 5,
        message: "You can upload up to 5 photos",
      },
      default: [],
    },

    location: {
      type: locationSchema,
      required: [true, "Animal location is required"],
    },

    address: {
      type: String,
      required: [true, "Address is required"],
      trim: true,
    },

    locationDescription: {
      type: String,
      required: [true, "Location description is required"],
      trim: true,
    },

    isAggressive: {
      type: String,
      enum: ["Unknown", "Aggressive", "Frightened", "Friendly", "Calm"],
      default: "Unknown",
    },

    isStillThere: {
      type: String,
      enum: ["Yes", "No", "Unknown"],
      default: "Yes",
    },

    previousHelp: {
      type: String,
      enum: ["No", "Yes", "Unknown"],
      default: "No",
    },

    additionalDetails: {
      type: String,
      trim: true,
    },

    isAnonymous: {
      type: Boolean,
      default: false,
    },

    reporterName: {
      type: String,
      trim: true,
      required: [
        function () {
          return !this.isAnonymous;
        },
        "Reporter name is required when not submitting anonymously",
      ],
    },

    reporterPhone: {
      type: String,
      trim: true,
      required: [
        function () {
          return !this.isAnonymous;
        },
        "Reporter phone is required when not submitting anonymously",
      ],
    },

    reporterEmail: {
      type: String,
      trim: true,
    },

    status: {
      type: String,
      enum: ["Pending", "In Progress", "Rescued", "Closed"],
      default: "Pending",
    },

    owner: {
      type: Schema.Types.ObjectId,
      ref: "Owner",
      required: true,
    },
  },
  { timestamps: true },
);

export default model("StrayReport", strayReportSchema);
