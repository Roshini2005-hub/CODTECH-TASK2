const express = require("express");
const router = express.Router();
const {
  getAllMembers,
  getMemberById,
  createMember,
  updateMember,
  deleteMember,
  issueBook,
  returnBook
} = require("../controllers/memberController");

router.get("/", getAllMembers);
router.get("/:id", getMemberById);
router.post("/", createMember);
router.put("/:id", updateMember);
router.delete("/:id", deleteMember);
router.post("/:id/issue", issueBook);
router.post("/:id/return", returnBook);

module.exports = router;