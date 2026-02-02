const { uploadNote } = require("../services/note.service");
const Note = require("../models/note.model");

exports.uploadNoteController = async (req, res) => {
  try {
    const { title, description, tags, price } = req.body;
    const userId = req.user.id;

    if (!req.files?.file || !req.files?.thumbnail) {
      return res.status(400).json({
        success: false,
        message: "File and thumbnail are required",
      });
    }

    const fileUrl = req.files.file[0].path;
    const thumbnailUrl = req.files.thumbnail[0].path;

    const note = await uploadNote({
      title,
      description,
      tags,
      price,
      fileUrl,
      thumbnailUrl,
      userId,
    });

    res.status(201).json({
      success: true,
      message: "Note uploaded successfully",
      note,
    });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({
      success: false,
      message: "Something went wrong while uploading note",
    });
  }
};

exports.getAllNotesController = async (req, res) => {
  try {
    const notes = await Note.find()
      .populate("uploadedBy", "userName email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      notes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch notes",
    });
  }
};

exports.getNoteByIdController = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id)
      .populate("uploadedBy", "userName email");

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
      });
    }

    res.status(200).json({
      success: true,
      note,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid note ID",
    });
  }
};
