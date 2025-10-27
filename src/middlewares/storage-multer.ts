import multer from "multer";
export const storage =  multer.diskStorage({
    destination:"uploads",
    filename(req,file,callback){
    const parts = file.originalname.split(".");
    const ext = parts[parts.length - 1];
    const filename = `${file.originalname}-${Date.now()}.${ext}`;
    callback(null,filename);
    }
}); 