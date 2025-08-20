const mongoose=require('mongoose');
const Review=require('./Review'); // importing review model to use it in product schema

const productSchema=new mongoose.Schema({
    name:{
        type:String,
        trim:true,
        required:true
    },
    image:{
        type:String,
        trim:true,
        // required:true

    },
    price: {
        type: Number,
        required: true,
        min:0

    },
    desc:{
        type:String,
        trim:true
    },
    reviews:[
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Review'

        }
    ]

})

// middleware jo bts mongoodb operations karwane par use hota h and iske andar pre and post middlewares hote h which are basically used over the schema and before the model in js class. 
productSchema.post('findOneAndDelete', async function(product) {
    if (product && product.reviews.length > 0) {
        await Review.deleteMany({ _id: { $in: product.reviews } });
    }
});

let Product=mongoose.model('Product', productSchema);
module.exports=Product;