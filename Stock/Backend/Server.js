const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const bcrypt = require('bcryptjs');
const User = require('./models/User');

require('dotenv').config();

const Product = require('./models/Product');
const Category = require('./models/Category');
const StockHistory = require('./models/StockHistory');

const app = express();

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
    res.send("Stock Management Backend Running");
});
// USER REGISTRATION
app.post('/register', async (req, res) => {
    try {
        const { email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                message: "Email Already Registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            email,
            password: hashedPassword
        });

        await newUser.save();

        res.status(201).json({
            message: "Registration Successful"
        });

    } catch (err) {
        res.status(500).json({
            message: "Registration Failed"
        });
    }
});

// USER LOGIN
app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user
        const existingUser = await User.findOne({ email });

        if (!existingUser) {
            return res.status(401).json({
                message: "Invalid Email or Password"
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            existingUser.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid Email or Password"
            });
        }

        res.status(200).json({
            message: "Login Successful"
        });

    } catch (err) {
        res.status(500).json({
            message: "Login Failed"
        });
    }
});

app.post('/products', async (req, res) => {
    try {
        const newProduct = new Product({
            name: req.body.name,
            categoryId: req.body.categoryId,
            price: req.body.price,
            quantity: req.body.quantity,
            minStock: req.body.minStock,
            description: req.body.description,
            id: req.body.id
        });

        const savedProduct = await newProduct.save();

        res.status(201).json({
            message: "Product Added Successfully",
            product: savedProduct
        });
    }
    catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});
app.post('/categories', async (req, res) => {
    try {
        const newCategory = new Category({
            name: req.body.name,
            description: req.body.description,
            id: req.body.id
        });

        const savedCategory = await newCategory.save();

        res.status(201).json({
            message: "Category Added Successfully",
            category: savedCategory
        });
    }
    catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});
app.get('/categories', async (req, res) => {
    try {
        const categories = await Category.find();

        res.status(200).json(categories);
    }
    catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});
app.put('/categories/:id', async (req, res) => {
    try {
        const updatedCategory = await Category.findOneAndUpdate(
            { id: req.params.id },
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedCategory) {
            return res.status(404).json({
                message: "Category Not Found"
            });
        }

        res.status(200).json({
            message: "Category Updated Successfully",
            category: updatedCategory
        });
    }
    catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});
app.delete('/categories/:id', async (req, res) => {
    try {
        const deletedCategory = await Category.findOneAndDelete({
            id: req.params.id
        });

        if (!deletedCategory) {
            return res.status(404).json({
                message: "Category Not Found"
            });
        }

        res.status(200).json({
            message: "Category Deleted Successfully",
            category: deletedCategory
        });
    }
    catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});
app.post('/stockHistory', async (req, res) => {
    try {
        const newHistory = new StockHistory({
            productId: req.body.productId,
            productName: req.body.productName,
            type: req.body.type,
            quantity: req.body.quantity,
            previousStock: req.body.previousStock,
            newStock: req.body.newStock,
            date: req.body.date,
            remarks: req.body.remarks,
            id: req.body.id
        });

        const savedHistory = await newHistory.save();

        res.status(201).json({
            message: "Stock History Added Successfully",
            history: savedHistory
        });
    }
    catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});
app.get('/stockHistory', async (req, res) => {
    try {
        const histories = await StockHistory.find();

        res.status(200).json(histories);
    }
    catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});
app.put('/stockHistory/:id', async (req, res) => {
    try {
        const updatedHistory = await StockHistory.findOneAndUpdate(
            { id: req.params.id },
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedHistory) {
            return res.status(404).json({
                message: "Stock History Not Found"
            });
        }

        res.status(200).json({
            message: "Stock History Updated Successfully",
            history: updatedHistory
        });
    }
    catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});
app.delete('/stockHistory/:id', async (req, res) => {
    try {
        const deletedHistory = await StockHistory.findOneAndDelete({
            id: req.params.id
        });

        if (!deletedHistory) {
            return res.status(404).json({
                message: "Stock History Not Found"
            });
        }

        res.status(200).json({
            message: "Stock History Deleted Successfully",
            history: deletedHistory
        });
    }
    catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});
app.post('/stock/update', async (req, res) => {
    try {
        const { productId, type, quantity, remarks, id } = req.body;

        const product = await Product.findOne({ id: productId });

        if (!product) {
            return res.status(404).json({
                message: "Product Not Found"
            });
        }

        if (!['IN', 'OUT'].includes(type)) {
            return res.status(400).json({
                message: "Invalid Stock Type"
            });
        }

        if (!Number.isInteger(quantity) || quantity <= 0) {
            return res.status(400).json({
                message: "Quantity must be a positive number"
            });
        }

        const previousStock = product.quantity;

        if (type === 'OUT' && quantity > previousStock) {
            return res.status(400).json({
                message: "Insufficient Stock"
            });
        }

        if (type === 'IN') {
            product.quantity += quantity;
        } else {
            product.quantity -= quantity;
        }

        await product.save();

        const history = new StockHistory({
            productId: product.id,
            productName: product.name,
            type: type,
            quantity: quantity,
            previousStock: previousStock,
            newStock: product.quantity,
            date: new Date().toISOString(),
            remarks: remarks,
            id: id
        });

        await history.save();

        res.status(200).json({
            message: "Stock Updated Successfully",
            product: product,
            history: history
        });
    }
    catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});
app.get('/products/low-stock', async (req, res) => {
    try {
        const products = await Product.find({
            $expr: {
                $lte: ['$quantity', '$minStock']
            }
        });

        res.status(200).json({
            message: "Low Stock Products",
            products: products
        });
    }
    catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});
app.get('/dashboard', async (req, res) => {
    try {
        const totalProducts = await Product.countDocuments();

        const totalCategories = await Category.countDocuments();

        const products = await Product.find();

        const totalStock = products.reduce(
            (sum, product) => sum + product.quantity, 0
        );

        const lowStockCount = await Product.countDocuments({
            $expr: {
                $lte: ['$quantity', '$minStock']
            }
        });

        res.status(200).json({
            totalProducts,
            totalCategories,
            totalStock,
            lowStockCount
        });
    }
    catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});
app.get('/products', async (req, res) => {
    try {
        const products = await Product.find();

        res.status(200).json(products);
    }
    catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});
app.put('/products/:id', async (req, res) => {
    try {
        const updatedProduct = await Product.findOneAndUpdate(
            { id: req.params.id },
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedProduct) {
            return res.status(404).json({
                message: "Product Not Found"
            });
        }

        res.status(200).json({
            message: "Product Updated Successfully",
            product: updatedProduct
        });
    }
    catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});
app.delete('/products/:id', async (req, res) => {
    try {
        const deletedProduct = await Product.findOneAndDelete({
            id: req.params.id
        });

        if (!deletedProduct) {
            return res.status(404).json({
                message: "Product Not Found"
            });
        }

        res.status(200).json({
            message: "Product Deleted Successfully",
            product: deletedProduct
        });
    }
    catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected Successfully");

    app.listen(process.env.PORT, () => {
        console.log("Server running on port " + process.env.PORT);
    });
})
.catch((err) => {
    console.log("MongoDB Connection Error:", err);
});