let express=require("express");
const { enquiryInsert, enquirylist, enquiryDelete, enquiryUpdate, enquirySingleRow } = require("../../controllers/web/enquiryController");
let enquiryRouter=express.Router();

enquiryRouter.post('/insert',enquiryInsert)
enquiryRouter.get('/list',enquirylist)
enquiryRouter.delete('/delete/:id',enquiryDelete)
enquiryRouter.get('/single/:id',enquirySingleRow)

enquiryRouter.put('/update/:id',enquiryUpdate)







module.exports={enquiryRouter};