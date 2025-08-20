const express=require('express');
const Product=require('../models/Product');
const router=express.Router();
const Review=require('../models/Review');
const {isLoggedIn,validateProduct}=require('../middleware');

router.get('/products',isLoggedIn,async(req,res)=>{
    try{
    let products=await Product.find({});
    res.render('products/index',{products});
    }
    catch(e){
        res.status(500).render('error', { err: e.message });
    }
    
});


// to show form for new product

router.get('/products/new',isLoggedIn,(req,res)=>{
    try{
    res.render('products/new');
    }
    catch(e){
        res.status(500).render('error', { err: e.message });
    }
});

// to create new product

router.post('/products', validateProduct, isLoggedIn,async (req,res)=>{
    try{
    let {name,image,price,desc}=req.body;
    await Product.create({name,image,price,desc});
    req.flash('success', 'Product added successfully!');
    res.redirect('/products');
    }
    catch(e){
        res.status(500).render('error', { err: e.message });
    }
});


//to show particular product

router.get('/products/:id',isLoggedIn,async (req,res)=>{
    try{
    let {id}=req.params;
    let product=await Product.findById(id).populate('reviews');
    res.render('products/show',{product});
    }
    catch(e){
        res.status(500).render('error', { err: e.message });
    }
});

// to edit the product 
router.get('/products/:id/edit', isLoggedIn,async (req, res) => {
    try {
        let { id } = req.params;
        let product = await Product.findById(id);
        res.render('products/edit', { product });
    } catch (e) {
        res.status(500).render('error', { err: e.message });
    }
});

// to actually edit the daata
router.patch('/products/:id', validateProduct,isLoggedIn,async (req,res)=>{
    try{
    let {id}=req.params;
    let found=await Product.findByIdAndUpdate(id,req.body);
    req.flash('success', 'Product updated successfully!');
    res.redirect(`/products/${id}`);
    }
    catch(e){
        res.status(500).render('error', { err: e.message });
    }
});

// to delete the product
router.delete('/products/:id',isLoggedIn,async (req,res)=>{
    try{
    let {id}=req.params;
    let product=await Product.findById(id);
    // for(let reviewId of product.reviews){
    //     Review.findByIdAndDelete(reviewId); // this is not the ideal way to delere reviews instead we can use middlewares
    // }
    await Product.findByIdAndDelete(id);
    req.flash('success', 'Product deleted successfully!');
    res.redirect('/products');
    }
    catch(e){
        res.status(500).render('error', { err: e.message });
    }
});


module.exports=router;