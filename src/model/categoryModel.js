const mongoose = require("mongoose");

const DataSchema = mongoose.Schema({
    category_name:{type:String, unique:true, required:true},
    category_image:{type:String, required:true},
},
{

    timestamps:true,
    versionKey:false
}
)

const categoryModel = mongoose.model("category", DataSchema);
module.exports = categoryModel