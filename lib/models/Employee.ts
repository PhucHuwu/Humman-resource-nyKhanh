import mongoose, { Schema, Document } from "mongoose";

export interface IEmployee extends Document {
  fullName: string;
  email: string;
  phone: {
    countryCode: string;
    nationalNumber: string;
  };
  position: string;
  department: string;
  status: "ACTIVE" | "INACTIVE" | "ON_LEAVE";
  avatarUrl?: string;
  dob: Date;
  gender: "MALE" | "FEMALE" | "OTHER";
  employeeCode: string;
  startDate: Date;
  endDate?: Date;
  salary: number;
  note?: string;
  address: {
    address1: string;
    address2?: string;
    city: string;
    state: string;
    postcode: string;
    country: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const EmployeeSchema = new Schema<IEmployee>(
  {
    fullName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    phone: {
      countryCode: {
        type: String,
        required: true,
      },
      nationalNumber: {
        type: String,
        required: true,
      },
    },
    position: {
      type: String,
      required: true,
    },
    department: {
      type: String,
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: ["ACTIVE", "INACTIVE", "ON_LEAVE"],
      default: "ACTIVE",
      index: true,
    },
    avatarUrl: {
      type: String,
    },
    dob: {
      type: Date,
      required: true,
    },
    gender: {
      type: String,
      enum: ["MALE", "FEMALE", "OTHER"],
      required: true,
    },
    employeeCode: {
      type: String,
      required: true,
      unique: true,
    },
    startDate: {
      type: Date,
      required: true,
      index: true,
    },
    endDate: {
      type: Date,
    },
    salary: {
      type: Number,
      required: true,
    },
    note: {
      type: String,
    },
    address: {
      address1: {
        type: String,
        required: true,
      },
      address2: {
        type: String,
      },
      city: {
        type: String,
        required: true,
      },
      state: {
        type: String,
        required: true,
      },
      postcode: {
        type: String,
        required: true,
      },
      country: {
        type: String,
        required: true,
      },
    },
  },
  {
    timestamps: true,
    collection: "employees",
  }
);

// Indexes
EmployeeSchema.index({ fullName: 1 });

export default mongoose.models.Employee || mongoose.model<IEmployee>("Employee", EmployeeSchema);
