const port = 4000;
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");
const cors = require("cors");
const fs = require("fs");
const currentUser = {};

// Middleware
app.use(express.json());
app.use(cors());
app.use("/images", express.static("upload/images"));

// Ensure upload folder exists
const uploadDir = "./upload/images";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// MongoDB connection
mongoose
  .connect("mongodb://localhost:27017/modemart")
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Test route
app.get("/", (req, res) => {
  res.send("Express App is running");
});

// Image storage setup using multer
const storage = multer.diskStorage({
  destination: "./upload/images",
  filename: (req, file, cb) => {
    cb(
      null,
      `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`
    );
  },
});
const upload = multer({ storage });

// Image upload route
app.post("/upload", upload.single("product"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: 0,
      message: "No file uploaded. Field name must be 'product'.",
    });
  }

  res.json({
    success: 1,
    image_url: `http://localhost:${port}/images/${req.file.filename}`,
  });
});

// Product schema
const Product = mongoose.model("Product", {
  id: { type: Number, required: true },
  name: { type: String, required: true },
  image: { type: String, required: true },
  category: { type: String, required: true },
  new_price: { type: Number, required: true },
  old_price: { type: Number, required: true },
  date: { type: Date, default: Date.now },
  available: { type: Boolean, default: true },
});

// Add product
app.post("/addproduct", async (req, res) => {
  const products = await Product.find({});
  let id = products.length > 0 ? products[products.length - 1].id + 1 : 1;

  const product = new Product({
    id: id,
    name: req.body.name,
    image: req.body.image,
    category: req.body.category,
    new_price: req.body.new_price,
    old_price: req.body.old_price,
    date: req.body.date,
    available: req.body.available,
  });

  await product.save();
  console.log("Product added successfully:", product.name);
  res.json({ success: true, name: product.name });
});

// Remove product
app.post("/removeproduct", async (req, res) => {
  await Product.findOneAndDelete({ id: req.body.id });
  console.log("Product deleted:", req.body.name);
  res.json({ success: true, message: req.body.name });
});

// Get all products
app.get("/allproducts", async (req, res) => {
  const products = await Product.find({});
  console.log("Fetched all products");
  res.send(products);
});

// User schema
const Users = mongoose.model("Users", {
  name: { type: String, required: true }, // Fixed from name:true to required:true
  email: { type: String, unique: true },
  password: { type: String },
  cartData: { type: Object },
  date: { type: Date, default: Date.now },
});

// Signup route
app.post("/signup", async (req, res) => {
  const existingUser = await Users.findOne({ email: req.body.email });
  if (existingUser) {
    return res.status(400).json({
      success: false,
      errors: "User already exists with this email",
    });
  }

  let cart = {};
  for (let i = 0; i < 300; i++) cart[i] = 0;

  const user = new Users({
    name: req.body.username,
    email: req.body.email,
    password: req.body.password,
    cartData: cart,
  });

  await user.save();
  const token = jwt.sign({ user: { id: user._id } }, "secret_ecom");

  res.json({ success: true, token });
});

// // Login route
// app.post("/login", async (req, res) => {
//   const user = await Users.findOne({ email: req.body.email });

//   if (user) {
//     const isPasswordCorrect = req.body.password === user.password;
//     if (isPasswordCorrect) {
//       const token = jwt.sign({ user: { id: user._id } }, "secret_ecom");
//       res.json({ success: true, token });
//     } else {
//       res.json({ success: false, errors: "Wrong password" });
//     }
//   } else {
//     res.json({ success: false, errors: "Wrong Email Id" });
//   }
// });

//offers model
const Offers = mongoose.model("Offers", {
  name: { type: String, required: true },
  code: { type: String, required: true },
  discount: { type: Number, required: true },
  isUsed: { type: Boolean, default: false },
});

function generateOfferCode(name) {
  const prefix = name.substring(0, 3).toUpperCase();
  const randomDigits = Math.floor(100 + Math.random() * 900);
  return `${prefix}${randomDigits}`;
}

app.post("/login", async (req, res) => {
  try {
    console.log("Login attempt for:", req.body.email);
    const user = await Users.findOne({ email: req.body.email });

    if (!user) {
      console.log("Login failed: User not found");
      return res.json({ success: false, errors: "Wrong Email Id" });
    }

    const isPasswordCorrect = req.body.password === user.password;
    if (!isPasswordCorrect) {
      console.log("Login failed: Incorrect password");
      return res.json({ success: false, errors: "Wrong password" });
    }

    console.log("Login successful for user:", user.name);
    const token = jwt.sign({ user: { id: user._id } }, "secret_ecom");

    // Always create a new offer on login for testing purposes
    const offerCode = generateOfferCode(user.name);
    console.log("Generated offer code:", offerCode);

    // Create a welcome offer
    const newOffer = new Offers({
      name: user.name,
      code: offerCode,
      discount: 10,
      isUsed: false,
    });

    await newOffer.save();
    console.log("New offer saved:", offerCode);

    // Return token and offer info
    res.json({
      success: true,
      token,
      offer: {
        code: offerCode,
        discount: newOffer.discount,
      },
    });

    //set user data in currentUser
    currentUser.name = user.name;
    currentUser.email = user.email;
    currentUser.id = user._id;
    currentUser.cartData = user.cartData;

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, errors: "Server error" });
  }
});


// New collections
app.get("/newcollections", async (req, res) => {
  const products = await Product.find({});
  const newCollection = products.slice(-8);
  console.log("Fetched new collections");
  res.json(newCollection);
});

// Popular in women category
app.get("/popularinwomen", async (req, res) => {
  const products = await Product.find({ category: "women" });
  const popular = products.slice(0, 4);
  console.log("Fetched popular in women");
  res.json(popular);
});

// Auth middleware
const fetchuser = async (req, res, next) => {
  const token = req.header("auth-token");
  if (!token) {
    return res
      .status(401)
      .send({ errors: "Please authenticate using a valid token" });
  }

  try {
    const data = jwt.verify(token, "secret_ecom");
    req.user = data.user;
    console.log("User authenticated:", req.user);
    next();
  } catch {
    res
      .status(401)
      .send({ errors: "Please authenticate using a valid token" });
  }
};

// Add to cart
app.post("/addtocart", fetchuser, async (req, res) => {
  try {
    console.log("Add to cart request:", req.body);
    
    // Check if itemID or itemId was sent
    const itemId = req.body.itemID || req.body.itemId;
    
    if (!itemId) {
      console.log("Missing itemId in request");
      return res.status(400).json({ success: false, error: "Missing item ID" });
    }
    
    console.log("Adding item with ID:", itemId);
    const userData = await Users.findOne({ _id: req.user.id });
    
    // Initialize if it doesn't exist
    if (userData.cartData[itemId] === undefined) {
      userData.cartData[itemId] = 0;
      console.log("Initialized new cart item:", itemId);
    }
    
    // Increment the count
    userData.cartData[itemId] += 1;
    
    console.log("Updated cart data:", userData.cartData);
    
    // Update in database
    await Users.updateOne({ _id: req.user.id }, { cartData: userData.cartData });
    
    console.log("Added to cart:", req.body.itemId, "New count:", userData.cartData[req.body.itemId]);
    res.json({
      success: true,
      message: "Added to cart",
      itemId: req.body.itemId,
      count: userData.cartData[req.body.itemId]
    });
  } catch (error) {
    console.error("Error adding to cart:", error);
    res.status(500).json({ success: false, error: "Failed to add item to cart" });
  }
});

// Remove from cart
app.post("/removefromcart", fetchuser, async (req, res) => {
  try {
    const userData = await Users.findOne({ _id: req.user.id });
    
    // Check if item exists and has positive count
    if (userData.cartData[req.body.itemId] && userData.cartData[req.body.itemId] > 0) {
      userData.cartData[req.body.itemId] -= 1;
      await Users.updateOne({ _id: req.user.id }, { cartData: userData.cartData });
      console.log("Removed from cart:", req.body.itemId, "New count:", userData.cartData[req.body.itemId]);
      
      res.json({
        success: true,
        message: "Removed from cart",
        itemId: req.body.itemId,
        count: userData.cartData[req.body.itemId]
      });
    } else {
      res.json({ success: false, message: "Item not in cart" });
    }
  } catch (error) {
    console.error("Error removing from cart:", error);
    res.status(500).json({ success: false, error: "Failed to remove item from cart" });
  }
});

// Get cart
app.get("/getcart", fetchuser, async (req, res) => {
  try {
    console.log("Get cart request for user ID:", req.user.id);
    const userData = await Users.findOne({ _id: req.user.id });
    if (!userData) {
      console.log("User not found for cart fetch");
      return res.status(404).json({ success: false, error: "User not found" });
    }
    
    // For compatibility with frontend, return the cartData directly as it's expecting
    // The frontend is built to work with the simple cart structure
    console.log("Returning cart data directly for compatibility");
    
    // Check if cartData exists and is properly formatted
    if (!userData.cartData) {
      console.log("User has no cartData, creating empty cart");
      let cart = {};
      for (let i = 0; i < 300; i++) {
        cart[i] = 0;
      }
      return res.json(cart);
    }
    
    // Count non-zero items
    let itemCount = 0;
    for (const quantity of Object.values(userData.cartData)) {
      if (quantity > 0) itemCount++;
    }
    
    console.log("Cart fetched, items:", itemCount);
    return res.json(userData.cartData);
    
  } catch (error) {
    console.error("Error fetching cart:", error);
    res.status(500).json({ success: false, error: "Failed to fetch cart" });
  }
});

app.get("/offers", fetchuser, async (req, res) => {
  try {
    console.log("Offers request received for user ID:", req.user.id);
    
    const user = await Users.findById(req.user.id);
    if (!user) {
      console.log("User not found for offers request");
      return res.status(404).json({ error: "User not found" });
    }

    console.log("Looking for offers with name:", user.name);
    const offers = await Offers.find({ name: user.name, isUsed: false });
    console.log("Found offers:", offers.length, offers);

    console.log("Fetched offers for user:", user.name);
    res.json(offers);
  } catch (err) {
    console.error("Error fetching offers:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// Validate promo code
app.post("/validateoffer", fetchuser, async (req, res) => {
  try {
    const { code } = req.body;
    
    // Find the offer with the provided code
    const offer = await Offers.findOne({ code: code, isUsed: false });
    
    if (!offer) {
      return res.json({ 
        success: false, 
        message: "Invalid promo code or code already used" 
      });
    }
    
    // Check if the offer belongs to the current user
    const user = await Users.findById(req.user.id);
    if (offer.name !== user.name) {
      return res.json({ 
        success: false, 
        message: "This promo code is not valid for your account" 
      });
    }
    
    return res.json({ 
      success: true, 
      discount: offer.discount,
      code: offer.code
    });
  } catch (err) {
    console.error("Error validating offer:", err);
    res.status(500).json({ success: false, error: "Server error" });
  }
});

// Order schema
const Order = mongoose.model("Order", {
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'Users', required: true },
  username: { type: String, required: true },
  email: { type: String, required: true },
  address: { type: String, required: true },
  products: { type: Array, required: true }, // Array of product objects
  orderTotal: { type: Number, required: true },
  discountApplied: { type: Number, default: 0 },
  discountCode: { type: String },
  finalAmount: { type: Number, required: true },
  orderDate: { type: Date, default: Date.now },
  estimatedDelivery: { type: Date },
  status: { type: String, default: 'Placed' }
});

// Place order
app.post("/placeorder", fetchuser, async (req, res) => {
  try {
    console.log("Order placement request received with body:", req.body);
    const { address, products, orderTotal, discountCode, discountApplied, finalAmount } = req.body;
    
    if (!address) {
      console.log("Order rejected: Missing address");
      return res.status(400).json({ success: false, error: "Address is required" });
    }
    
    if (!products || !Array.isArray(products) || products.length === 0) {
      console.log("Order rejected: Empty or invalid products array");
      return res.status(400).json({ success: false, error: "Products array is required" });
    }
    
    // Get user information
    const user = await Users.findById(req.user.id);
    if (!user) {
      console.log("Order rejected: User not found");
      return res.status(404).json({ success: false, error: "User not found" });
    }
    
    console.log("Processing order for user:", user.name);
    
    // Calculate estimated delivery date (7 days from now)
    const estimatedDelivery = new Date();
    estimatedDelivery.setDate(estimatedDelivery.getDate() + 7);
    
    // Create new order
    const order = new Order({
      userId: user._id,
      username: user.name,
      email: user.email,
      address,
      products,
      orderTotal,
      discountApplied,
      discountCode,
      finalAmount,
      orderDate: new Date(),
      estimatedDelivery,
      status: "Placed"
    });
    
    await order.save();
    
    // If discount code was applied, mark it as used
    if (discountCode) {
      await Offers.updateOne({ code: discountCode }, { isUsed: true });
    }
    
    // Clear user's cart
    const emptyCart = {};
    for (let i = 0; i < 300; i++) emptyCart[i] = 0;
    
    await Users.updateOne({ _id: user._id }, { cartData: emptyCart });
    
    res.json({ 
      success: true, 
      message: "Order placed successfully",
      orderId: order._id,
      estimatedDelivery
    });
    
  } catch (err) {
    console.error("Error placing order:", err);
    res.status(500).json({ success: false, error: "Server error" });
  }
});

// Get user orders
app.get("/myorders", fetchuser, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id }).sort({ orderDate: -1 });
    res.json(orders);
  } catch (err) {
    console.error("Error fetching orders:", err);
    res.status(500).json({ success: false, error: "Failed to fetch orders" });
  }
});


// Start the server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
