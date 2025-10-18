import mongoose from "mongoose";

const ResumeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  personalInfo: {
    fullName: String,
    email: String,
    phone: String,
    linkedin: String,
    github: String,
    summary: String,
    profilePhoto: String,
  },
  education: [
    {
      degree: String,
      college: String,
      year: String,
      marks: String,
    }
  ],
  experience: [
    {
      role: String,
      company: String,
      startDate: Date,
      endDate: Date,
      description: String,
    }
  ],
  projects: [
    {
      title: String,
      description: String,
      technologies: [String],
      verifiedBy: String,  
      link: String
    }
  ],
  skills: [String],
  certifications: [
    {
      title: String,
      provider: String,
      date: Date,
      verified: Boolean
    }
  ],
  achievements: [
    {
      title: String,
      description: String,
      date: Date
    }
  ],
}, { timestamps: true });

const Resume = mongoose.model("Resume", ResumeSchema);
export default Resume;
  
