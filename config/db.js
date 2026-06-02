const mongoose = require("mongoose");

const connectDb = async () => {
    try{
        console.log(process.env.MONGO_URL,"2");

        const connection = await mongoose.connect(process.env.MONGO_URL);
        console.log("Database Connection");
        
    }catch(errer){
        console.log(errer);
        
    }
};

module.exports = connectDb