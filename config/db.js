const mongoose = require("mongoose");

const connectDB = async () => {

    try {

        await mongoose.connect("mongodb+srv://vivek:vivek999@cluster0.ziwjlzt.mongodb.net/cognifyzDB");

        console.log("Database Connected");

    } catch (err) {

        console.log(err);
        process.exit(1);

    }

};

module.exports = connectDB;