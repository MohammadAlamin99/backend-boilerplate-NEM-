import express from "express";
import { sendResponse } from "../utils/sendResponse";

const router = express.Router();

// routes
router.get("/", (req, res) => {
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Route working fine 🚀",
    data: {
      status: "OK",
      route: "/",
    },
  });
});

export default router;