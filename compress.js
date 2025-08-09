document.addEventListener('DOMContentLoaded', () => {
    const fileInput = document.getElementById('fileInput');
    const dropZone = document.getElementById('dropZone');
    const compressBtn = document.getElementById('compressBtn');
    const originalInfo = document.getElementById('originalInfo');
    const compressedInfo = document.getElementById('compressedInfo');
    let currentFile = null;
    
    // Initialize file upload
    setupFileUpload(fileInput, dropZone, handleFileSelect);
    
    function handleFileSelect(files) {
        if (files.length > 0) {
            currentFile = files[0];
            updateFileInfo(currentFile);
            compressBtn.disabled = false;
        }
    }
    
    function updateFileInfo(file) {
        originalInfo.innerHTML = `
            <p><strong>${file.name}</strong></p>
            <p>${formatFileSize(file.size)}</p>
        `;
        
        // Estimate compression
        const compressionLevel = document.querySelector('input[name="compression"]:checked').value;
        let estimatedSize = file.size;
        
        switch(compressionLevel) {
            case 'low': estimatedSize *= 0.7; break;
            case 'medium': estimatedSize *= 0.5; break;
            case 'high': estimatedSize *= 0.3; break;
        }
        
        compressedInfo.innerHTML = `
            <p><strong>${file.name.replace('.pdf', '_compressed.pdf')}</strong></p>
            <p>~${formatFileSize(estimatedSize)}</p>
            <p class="reduction">${Math.round((1 - (estimatedSize/file.size)) * 100)}% smaller</p>
        `;
    }
    
    // Update estimate when compression level changes
    document.querySelectorAll('input[name="compression"]').forEach(radio => {
        radio.addEventListener('change', () => {
            if (currentFile) updateFileInfo(currentFile);
        });
    });
    
    compressBtn.addEventListener('click', async () => {
        if (!currentFile) return;
        
        compressBtn.disabled = true;
        compressBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Compressing...';
        
        try {
            // Simulate compression processing
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // In a real app, this would be the compressed file from your backend
            const compressedFileUrl = '#';
            
            showDownloadButton(compressedFileUrl);
        } catch (error) {
            showError(error);
        } finally {
            compressBtn.disabled = false;
            compressBtn.textContent = 'Compress PDF';
        }
    });
    
    function showDownloadButton(url) {
        const downloadBtn = document.createElement('a');
        downloadBtn.href = url;
        downloadBtn.className = 'btn download-btn';
        downloadBtn.innerHTML = '<i class="fas fa-download"></i> Download Compressed PDF';
        downloadBtn.download = currentFile.name.replace('.pdf', '_compressed.pdf');
        
        compressedInfo.appendChild(downloadBtn);
    }
    
    function showError(error) {
        const errorElement = document.createElement('p');
        errorElement.className = 'error';
        errorElement.textContent = error.message || 'Compression failed';
        compressedInfo.appendChild(errorElement);
    }
});