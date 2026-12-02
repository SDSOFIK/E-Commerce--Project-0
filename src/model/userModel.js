const mongoose = require("mongoose");

const bcrypt = require("bcrypt")
const DataSchema =new mongoose.Schema({

Email:{
    type:String,
    unique: true,
    required: true,
    lowercase: true,
},
password:{
    type:String,
    required: true ,
},
cus_name:{type:String},
cus_Addres:{type:String},
cus_city:{type:String},
cus_country:{type:String},
cus_fax:{type:String},
cus_mobile:{type:String},
cus_postcode:{type:String},
cus_state:{type:String},



ship_name:{type:String},
ship_addres:{type:String},
ship_city:{type:String},
ship_country:{type:String},
ship_mobile:{type:String},
ship_postcode:{type:String},
ship_state:{type:String},
    
},
{
    timestamps: true,
    versionKey: false ,
}
);

DataSchema.pre("save", async function (next){
    if(this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password, 10);
    next();
})


const userModel = mongoose.model("user", DataSchema);

module.exports = userModel ;