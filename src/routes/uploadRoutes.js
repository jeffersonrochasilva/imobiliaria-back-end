const express = require("express");
const upload = require("../../upload");
const router = express.Router();

router.post("/upload-images", upload.array("images", 10), (req, res) => {
  try {
    const urls = req.files.map((file) => file.path);
    return res.json({ urls });
  } catch (error) {
    return res.status(500).json({ error: "Erro ao enviar as imagens." });
  }
});

module.exports = router;
