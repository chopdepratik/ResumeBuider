import multer from "multer";
import path from "path"

export const storage = multer.diskStorage({
    destination:function(req, file, cb){
        cb(null,'upload/')
    },
    filename:function(req, file, cb){
        cb(null,Date.now()+"-"+path.extname(file.originalname));
    }
})
 
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed!"), false);
  }
};

// Export multer upload instance
export const upload = multer({ storage, fileFilter });