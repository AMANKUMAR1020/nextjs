// import mongoose from "mongoose"

// const accountModel = new mongoose.Schema({
//     account_id:Number,
//     limit:Number,
//     products:[{
//           String,
//           enum: ["Derivatives", "InvestmentStock"]
//         }],
    
// })
// module.exports = mongoose.model('account', accountModel);






// import mongoose from "mongoose";

// const accountModel = new mongoose.Schema({
//     account_id: Number,
//     limit: Number,
//     products: [{
//         type: String,
//         enum: ["Derivatives", "InvestmentStock"]
//     }]
// });

// export const Account = mongoose.model('accounts', accountModel);




import mongoose from "mongoose";

const accountModel = new mongoose.Schema({
    account_id: Number,
    limit: Number,
    products: [{
        type: String,
        of: String  // Specify the type of elements in the array
    }]
});

if (mongoose.connection.models['accounts']) {
    delete mongoose.connection.models['accounts'];
}

export const Account = mongoose.model('accounts', accountModel);
