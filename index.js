const express = require("express");
const path = require('path')
const shortId = require('shortid');
const urlRouter = require("./routes/url.js");
const { connectDb } = require("./connection.js");
const URL = require('./models/url.js')
const cookieParser = require('cookie-parser')
const {ristrictToLoggedinOnly , checkAuth} = require('./middleware/auth.js')


const staticRoute = require('./routes/static.js')
const userRoute = require('./routes/user.js')

const app = express();
const PORT = 8001;

connectDb("mongodb://localhost:27017/short-id")
    .then(() => console.log("Connect MongoDb Successful!"))
    .catch((err) => console.log("MongoDB Error:", err));

app.set('view engine' , 'ejs');
app.set('views' , path.resolve('./views'));    

app.use(express.json());
app.use(express.urlencoded({extended : false}));
app.use(cookieParser());

app.get('/' , async(req , res) => {
    const allUsers = await URL.find({});
    return res.render('home.ejs' , {
        urls : allUsers
    })
})

app.use("/url", ristrictToLoggedinOnly, urlRouter);
app.use('/user' , userRoute);
app.use('/' , checkAuth , staticRoute);




app.get("/url/:shortId", async (req, res) => {
    const shortId = req.params.shortId;

    const entry = await URL.findOneAndUpdate(
        { shortId },
        {
            $push: {
                visitHistory: {
                    timestamp: Date.now()
                }
            }
        },
    );

    if (!entry) {
        return res.status(404).json({
            error: "Short URL not found"
        });
    }    

    return res.redirect(entry.redirectURL);
});

app.listen(PORT, () => {
    console.log(`Server is Connected!: ${PORT}`);
});