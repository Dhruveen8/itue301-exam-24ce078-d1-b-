const mongoose = require('mongoose');
const slots = ['09:00','09:30','10:00','10:30','11:00','11:30','12:00','12:30'];
const User = mongoose.model('User', new mongoose.Schema({
  name: {type:String,required:true}, email:{type:String,required:true,unique:true,lowercase:true},
  password:{type:String,required:true,select:false}, phone:{type:String,match:/^\d{10}$/},
  role:{type:String,enum:['patient','doctor','admin'],default:'patient'}
},{timestamps:true,collection:'User'}));
const Doctor = mongoose.model('Doctor',new mongoose.Schema({
  name:{type:String,required:true},specialization:{type:String,required:true},
  consultationFee:{type:Number,required:true,min:100,max:5000},
  isAvailable:{type:Boolean,default:true}
},{timestamps:true,collection:'Doctor'}));
const appointmentSchema = new mongoose.Schema({
 appointmentNo:{type:String,required:true,unique:true},
 patientId:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},
 doctorId:{type:mongoose.Schema.Types.ObjectId,ref:'Doctor',required:true},
 date:{type:Date,required:true},timeSlot:{type:String,enum:slots,required:true},
 visitType:{type:String,enum:['in-person','video'],default:'in-person'},
 fee:{type:Number,min:0},status:{type:String,enum:['booked','checked-in','in-consultation','completed','cancelled'],default:'booked'}
},{timestamps:true,collection:'Appointment'});
appointmentSchema.index({patientId:1,date:-1});
appointmentSchema.index({doctorId:1,date:1,timeSlot:1},{unique:true,partialFilterExpression:{status:{$in:['booked','checked-in','in-consultation','completed']}}});
module.exports={User,Doctor,Appointment:mongoose.model('Appointment',appointmentSchema),slots};