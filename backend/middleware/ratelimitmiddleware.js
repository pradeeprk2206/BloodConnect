const ratelimit=require("express-rate-limit");
const limiter=ratelimit({
    windowsms:1*60*1000,
    limit:5,
    message:{
        success:false,
        message:"Too many Requests,Try after Sometime"
    },
    standardHeaders:"draft-8",
    legacyHeaders:false 
})
module.exports=limiter