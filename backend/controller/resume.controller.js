import User from "../model/auth.model.js";
import Resume from "../model/resume.model.js";
 
export const createResume = async (req, res) => {
    try {
        const { personalInfo, education, experience, projects, skills, certifications, achievements } = req.body;

        const user = await User.findById(req.user_id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User does not exist",
            });
        }

        const existingResume = await Resume.findOne({ userId: req.user_id });
        if (existingResume) {
            return res.status(400).json({
                success: false,
                message: "Resume already exists",
            });
        }

        const resume = await Resume.create({
            userId: req.user_id,
            personalInfo,
            education,
            experience,
            projects,
            skills,
            certifications,
            achievements,
        });

        res.status(201).json({
            success: true,
            message: "Resume created successfully",
            resume,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const getResume = async(req,res)=>{
    try {
        const resume = await Resume.findOne({userId:req.user_id})

        if(!resume){
            return res.status(404).json({
                success:false,
                message:"Resume does not exist"
            })
        }

        res.status(200).json({
            success:true,
            message:"Resume found",
            resume
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

export const updateResume = async (req, res) => {
    try {
        const { section, index } = req.params; 
        const data = req.body;  
        // Find the resume for the logged-in user
        const resume = await Resume.findOne({ userId: req.user_id });
        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Resume not found, create a resume first",
            });
        }

        
        if (!resume[section]) {
            return res.status(400).json({
                success: false,
                message: "Invalid section",
            });
        }

        
        if (index !== undefined) {
            if (!Array.isArray(resume[section])) {
                return res.status(400).json({
                    success: false,
                    message: "Section is not an array, cannot use index",
                });
            }

            if (index < 0 || index >= resume[section].length) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid index",
                });
            }

            // Merge the existing item with the new data (PATCH style)
            resume[section][index] = {
                ...resume[section][index].toObject(),
                ...data,
            };
        } else {
            // If no index, replace the whole section
            resume[section] = {
                ...resume[section],
                ...data
            } 
        }

        await resume.save();

        res.status(200).json({
            success: true,
            message: `${section} updated successfully`,
            resume,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const deleteSection = async (req, res) => {
  try {
    const { section } = req.params;

    const resume = await Resume.findOne({ userId: req.user_id });

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume does not exist, please create one first",
      });
    }

    if (!resume[section]) {
      return res.status(404).json({
        success: false,
        message: "Section does not exist",
      });
    }

    // ✅ Correct way to delete section content
    resume[section] = Array.isArray(resume[section]) ? [] : {};

    await resume.save();

    res.status(200).json({
      success: true,
      message: `${section} section deleted successfully`,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({ userId: req.user_id });

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume does not exist",
      });
    }

    await Resume.findByIdAndDelete(resume._id);

    res.status(200).json({
      success: true,
      message: "Resume deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};