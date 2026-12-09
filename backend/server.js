const dns=require("node:dns")
dns.setServers(["8.8.8.8","1.1.1.1"])

const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")
dotenv.config()
const limiter=require("./middleware/ratelimitmiddleware")
const connectDB = require("./config/db")
connectDB()
const userRoutes = require("./routes/userRoutes")
const app = express()

const allowedorigins=[
    "http://localhost:5173","https://blood-connect-beta-sepia.vercel.app"
]

const corsOptions={
    origin:function(origin,callback)
    {
        if(!origin)
        {
            return callback(null,true)
        }
        if(allowedorigins.includes(origin))
        {
            return callback(null,true)
        }
        else{
            return callback(new error("Not allowed by cors"))
        }
    },
    methods:["GET","PUT","POST","PATCH","DELETE"],
    AllowedHeader:["content-type","Authorization"]
}

app.use(cors(corsOptions))
app.use(express.json())




app.use(limiter)
const authRoutes=require("./routes/authroutes")
const errormiddleware = require("./middleware/errorhandlingmiddleware")
app.use("/api/users", userRoutes);
app.use("/api/auth",authRoutes)
app.use(errormiddleware)
app.get("/api/get", (req, res) => {
  res.json({ message: "API is working" })
})
app.listen(5000, () => {
  console.log("Server running on port 5000")
})