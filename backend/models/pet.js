import { Schema, model } from "mongoose";

const petSchema= new Schema(
  {
    name: {
      type: String,
      minlength: [3 , "Name must not be less than 3 characters"] ,
      maxlength: [25 , "Name must not be greatee than 25 characters"],
    },

    age: {
      type: String,
      required: [true, "Pet age is required"],
      match: [/^([1-9]\d*) (year|years|month|months|week|weeks|day|days)$/i, "age must be greater than 0 and like 2 years"],
    },

    gender: {
      type: String,
      required: [true, "Pet gender is required"],
      enum: ["Male","Female","Unknown"]
    },

    type: {
      type: String,
      required: [true, "Pet type is required"],
    },

    seed: {
      type: String
    },

    owner: {
      type: Schema.Types.ObjectId,
      ref: "Owner",
      required: true,
    },
  },
  { timestamps: true },
);

export default model("Pet", petSchema);
