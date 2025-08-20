

const{productSchema, reviewSchema}=require('./schema');

const validateProduct = async (req, res, next) => {
    try {
        let { name, image, price, desc } = req.body;
        await productSchema.validateAsync({ name, image, price, desc });
        next();
    } catch (error) {
        return res.render('error', { err: error.message });
    }
};

const validateReview=(req,res,next)=>{
    let {rating,comment}=req.body;
    const {error}=reviewSchema.validateAsync({rating,comment});
    if(error){
        return res.render('error', { err: error.message });
    }
    next();
}

const isLoggedIn=(req,res,next)=>{
    if(!req.isAuthenticated()){
        req.flash('error', 'You must be logged in to proceed.');
        return res.redirect('/login');
    }
    next();
}

module.exports={isLoggedIn,validateProduct, validateReview};