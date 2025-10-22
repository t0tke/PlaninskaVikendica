import mongoose from 'mongoose'

const userSchema = new mongoose.Schema(
{

  username: {
    type: String,
    unique: true,                 
    trim: true
  },

  password: {
    type: String,             
  },

  firstname: {
    type: String
  },

  lastname: {
    type: String
  },

  gender: {
    type: String,
    enum: ['M', 'Z'],             
  },

  address: {
    type: String
  },

  phone: {
    type: String
  },

  email: {
    type: String,
    unique: true                  
  },

  profileImage: {
    type: String,                 
    default: 'default.png'        
  },

  creditCard: {
    type: String 
  },

  type: {
    type: String,
    enum: ['turista', 'vlasnik', 'admin']  
  },

  active: {
    type: Boolean,
    default: false               
  },
  
  deactivated: {
    type: Boolean,
    default: false
  },
   pendingApproval: { 
    type: Boolean, 
    default: true 
  }   

}, { versionKey: false });

export default mongoose.model('UserModel', userSchema, 'users');