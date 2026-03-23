const express = require("express");
const router = express.Router();
const XLSX = require("xlsx");
const multer = require("multer");
const Excel = require("../Model/excelListModel");
const upload = multer({dest:"uploads/"})

router.get("/sheet-data", async (req, res) => {
  try {

    const response = await fetch("https://opensheet.elk.sh/1D-Cv224wjmW38bRoeQ_rtX3rpA5SdvaGLfn97xJ-i0g/Sheet1");

    const data = await response.json();

    res.json(data);

  } catch (error) {

    res.status(500).json(error);

  }
});
module.exports= router;

