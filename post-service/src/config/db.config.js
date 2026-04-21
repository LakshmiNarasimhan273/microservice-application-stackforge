const mongoose = require("mongoose");

const dbConnection = async () => {
    try{
        await mongoose.connect(process.env.db_uri);
        console.log("} Post Service connected to DB");
    }catch (err){
        console.error(err);
        process.exit(1);
    }
}

module.exports = dbConnection;