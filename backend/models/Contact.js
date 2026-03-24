import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  last: { type: String},
  email: { type: String, required: true  },
  message: { type: String, trim: true, maxlength: [70, "Message Connot be more than 70 Characters"], required: true },
  date: { type: Date, default: Date.now }
});

export default mongoose.model("Contact", contactSchema);
  