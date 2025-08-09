const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// File upload configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = 'uploads/';
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir);
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage });

// API Routes
app.post('/api/merge-pdf', upload.array('pdfs'), async (req, res) => {
    try {
        // In a real implementation, you would use a PDF library like pdf-lib
        // to merge the uploaded PDF files (req.files)
        
        // Simulate processing delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Return the URL of the merged PDF
        res.json({
            success: true,
            url: '/merged.pdf' // In real app, this would point to the generated file
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

app.post('/api/compress-pdf', upload.single('pdf'), async (req, res) => {
    try {
        const { compressionLevel } = req.body;
        
        // Simulate compression based on level
        let compressionRatio;
        switch(compressionLevel) {
            case 'low': compressionRatio = 0.7; break;
            case 'medium': compressionRatio = 0.5; break;
            case 'high': compressionRatio = 0.3; break;
            default: compressionRatio = 0.5;
        }
        
        // Simulate processing delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        res.json({
            success: true,
            url: '/compressed.pdf',
            originalSize: req.file.size,
            compressedSize: Math.round(req.file.size * compressionRatio)
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Start server
app.listen(port, () => {
    console.log(Server running on port ${port});
});