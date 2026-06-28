const express=require("express");
const router = express.Router();

//Insert Query model
const Query = require("../../Models/CustomerSupport/QueryModel");
const auth = require("../../middleware/auth");
//insert user controller
const QueryController = require("../../Controllers/CustomerSupport/QueryController");


router.get("/:userId",auth,QueryController.getAllQueries);
router.get("/",QueryController.getQueriesAdmin);
router.get('/analytics',QueryController.getCategoryAnalytics);
router.post("/",auth,QueryController.addQuery);
router.get("/query/:id",auth,QueryController.getById);
router.get("/admin/query/:id", QueryController.getByIdAdmin);
router.put("/:id",QueryController.updateQuery);
router.put("/admin/:id", QueryController.updateQueryAdmin);
router.delete("/:id",QueryController.deleteQuery);


//export
module.exports=router;