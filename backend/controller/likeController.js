const mongoose = require('mongoose')
const Upload = require('../AdminModel/adminUp')


const likes = async (req, res) => {
    try {
        const user_id = req.user._id;
        const { id } = req.body;

        const updatedUpload = await Upload.findByIdAndUpdate(
            id,
            { $addToSet: { likes: user_id } },
            { new: true }
        );

        if (!updatedUpload) {
            return res.status(404).json({ error: "Upload not found" });
        }

        res.json(updatedUpload);
    } catch (error) {
        console.error("Error in likes function:", error);
        res.status(500).json({ error: "Server error" });
    }
};

const unlikes = async (req, res) => {
    try {
        const user_id = req.user._id;
        const { id } = req.body;

        const updatedUpload = await Upload.findByIdAndUpdate(
            id,
            { $pull: { likes: user_id } },
            { new: true }
        );

        if (!updatedUpload) {
            return res.status(404).json({ error: "Upload not found" });
        }

        res.json(updatedUpload);
    } catch (error) {
        console.error("Error in unlikes function:", error);
        res.status(500).json({ error: "Server error" });
    }
};



module.exports = {likes, unlikes}