import mongoose from "mongoose";

const connecctDb = async ()=>{
   try{
    await mongoose.connect("mongodb+srv://greatstack:sachin787898@cluster0.galtapk.mongodb.net/");
    console.log("Db connected!!")
   }catch (error) {
    console.error("MongoDB connection failed:", error.message);
  }

}
export default connecctDb;
