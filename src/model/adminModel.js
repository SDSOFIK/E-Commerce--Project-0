const mongose = require("mongoose")
const bcrypt = require("bcryptjs")

const DataSchema = new mongose.Schema(
    {

        Email:{
            type:String,
            required:true,
            unique: true,
            lowercase: true,
        },
        Password:{
            type:String,
            required:true,
            minlength: 8,
        },

    },
        {
            timestamps:true,
            versionKey: false,
        }
);


DataSchema.pre("save", async function(next){
    if(!this.isModified("Password")) return next();

    this.Password = await bcrypt.hash(this.Password , 20);
    next();
})

const adminModel =mongose.model("admin", DataSchema);

module.exports = adminModel;