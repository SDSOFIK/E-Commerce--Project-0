const mongoose = require("mongoose")

const DataSchema = mongoose.Schema({
    brand_name:{type:String , unique:true , required:true},
    brand_image: {type: String, required: true}
},
{

    timestamps: true,
    versionKey: false
}
)

const brandModel = mongoose.model("brand", DataSchema);
module.exports = brandModel;