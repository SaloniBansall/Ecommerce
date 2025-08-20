const express=require('express');
const Review=require('../models/Review');
const router=express.Router();
const Product=require('../models/Product');
const {validateReview}=require('../middleware');

router.post('/products/:id/review', validateReview, async (req,res)=>{
    try{
    let {id}=req.params;
    let {rating,comment}=req.body;
    let product=await Product.findById(id); 
    let review=new Review({rating,comment});
    product.reviews.push(review);
    await review.save();
    await product.save();
    req.flash('success', 'Review added successfully!');
    res.redirect(`/products/${id}`);
    }
    catch(e){
        res.status(500).render('error', { err: e.message });
    }
})





module.exports=router;