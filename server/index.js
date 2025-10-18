let express= require("express");
let mongoose=require("mongoose");
let cors = require('cors');
const { enquiryRouter } = require("./App/routes/web/enquiry.Routes");
let app=express();
app.use(express.json());
app.use(cors());
require("dotenv").config();
//routes
app.use('/api/website/enquiry',enquiryRouter)



mongoose.connect(process.env.DBURL).then(()=>{     //now its not needed to call database specially
    console.log("connected to mongoDB")         //as we ar using model concept
    app.listen(process.env.PORT || 3000,()=>{         //before 'insert' only we need to create model
        console.log("server is running on port "+process.env.PORT)
    })
})