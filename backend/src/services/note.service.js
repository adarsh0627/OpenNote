const Note = require("../models/note.model");

const uploadNote = ({
  title,
  description,
  tags,
  price,
  fileUrl,
  thumbnailUrl,
  userId,
}) => {
  return Note.create({
    title,
    description,
    tags,
    price,
    file: fileUrl,
    thumbnail: thumbnailUrl,
    uploadedBy: userId,
  });
};

module.exports = { uploadNote };
