const express=require("express")
const {aunthenticate}=require("../middleware/auth")
const expensecontroller=require("../controllers/expenseController")
const router=express.Router()

router.post("/",aunthenticate,expensecontroller.addentries)
router.get("/download",aunthenticate, expensecontroller.downloadExpenses)
router.delete("/:id",aunthenticate,expensecontroller.deleteEntry)
router.get("/",aunthenticate,expensecontroller.getExpensesWithPagination)
router.get("/:userId",aunthenticate,expensecontroller.reteriveEntry)

module.exports=router;