const mongoose=require('mongoose');
const Product=require('./models/Product');
const products=[
    {
        name: 'Iphone 12',
        image: 'https://plus.unsplash.com/premium_photo-1681313824743-7b5a2a635938?q=80&w=1916&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        price: 80000,
        desc: 'This is a good phone but very costly.'
    },
    {
        name: 'Samsung Galaxy S21',
        image: 'https://plus.unsplash.com/premium_photo-1681313824743-7b5a2a635938?q=80&w=1916&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        price: 70000,
        desc: 'This is a nice phone with pro camera.'
    },
    {
        name: 'OnePlus 8T',
        image: 'https://plus.unsplash.com/premium_photo-1681313824743-7b5a2a635938?q=80&w=1916&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        price: 60000,
        desc: 'This is a good phone'
    },
    {
        name: 'Xiaomi Mi 10',
        image: 'https://plus.unsplash.com/premium_photo-1681313824743-7b5a2a635938?q=80&w=1916&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        price: 50000,
        desc: 'This is a good phone'
    }
]

async function seedDB(){
    try {
        await Product.deleteMany({}); // Optional: Clears existing data
        await Product.insertMany(products);
        console.log('Database seeded successfully!');
    } catch (error) {
        console.error('Error seeding database:', error.message);
    }
}

module.exports=seedDB;