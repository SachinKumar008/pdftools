document.addEventListener('DOMContentLoaded', () => {
    const fileInput = document.getElementById('fileInput');
    const dropZone = document.getElementById('dropZone');
    const filePreview = document.getElementById('filePreview');
    const mergeBtn = document.getElementById('mergeBtn');
    let files = [];
    
    // Initialize file upload handling
    setupFileUpload(fileInput, dropZone, handleFiles);
    
    function handleFiles(selectedFiles) {
        files = Array.from(selectedFiles);
        updateFilePreview();
        mergeBtn.disabled = files.length < 2;
    }
    
    function updateFilePreview() {
        filePreview.innerHTML = '';
        
        if (files.length === 0) {
            filePreview.innerHTML = '<p class="empty-message">No files selected</p>';
            return;
        }
        
        const list = document.createElement('div');
        list.className = 'file-list';
        
        files.forEach((file, index) => {
            const fileItem = document.createElement('div');
            fileItem.className = 'file-item';
            
            fileItem.innerHTML = `
                <div class="file-info">
                    <i class="fas fa-file-pdf"></i>
                    <span class="file-name">${file.name}</span>
                    <span class="file-size">${formatFileSize(file.size)}</span>
                </div>
                <div class="file-actions">
                    <button class="btn-move-up" data-index="${index}">
                        <i class="fas fa-arrow-up"></i>
                    </button>
                    <button class="btn-move-down" data-index="${index}">
                        <i class="fas fa-arrow-down"></i>
                    </button>
                    <button class="btn-remove" data-index="${index}">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            `;
            
            list.appendChild(fileItem);
        });
        
        filePreview.appendChild(list);
        
        // Add event listeners for file actions
        document.querySelectorAll('.btn-move-up').forEach(btn => {
            btn.addEventListener('click', moveFileUp);
        });
        
        document.querySelectorAll('.btn-move-down').forEach(btn => {
            btn.addEventListener('click', moveFileDown);
        });
        
        document.querySelectorAll('.btn-remove').forEach(btn => {
            btn.addEventListener('click', removeFile);
        });
    }
    
    function moveFileUp(e) {
        const index = parseInt(e.target.closest('button').dataset.index);
        if (index > 0) {
            [files[index], files[index - 1]] = [files[index - 1], files[index]];
            updateFilePreview();
        }
    }
    
    function moveFileDown(e) {
        const index = parseInt(e.target.closest('button').dataset.index);
        if (index < files.length - 1) {
            [files[index], files[index + 1]] = [files[index + 1], files[index]];
            updateFilePreview();
        }
    }
    
    function removeFile(e) {
        const index = parseInt(e.target.closest('button').dataset.index);
        files.splice(index, 1);
        updateFilePreview();
        mergeBtn.disabled = files.length < 2;
    }
    
    function formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
    
    mergeBtn.addEventListener('click', async () => {
        if (files.length < 2) return;
        
        mergeBtn.disabled = true;
        mergeBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Merging...';
        
        try {
            // In a real app, this would upload to your backend
            const formData = new FormData();
            files.forEach(file => formData.append('pdfs', file));
            
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // This would be the response from your backend
            const mergedPdfUrl = '#';
            
            showSuccessMessage(mergedPdfUrl);
        } catch (error) {
            showErrorMessage(error);
        } finally {
            mergeBtn.disabled = false;
            mergeBtn.textContent = 'Merge PDFs';
        }
    });
    
    function showSuccessMessage(url) {
        const successMsg = document.createElement('div');
        successMsg.className = 'success-message';
        successMsg.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <h3>PDFs Merged Successfully!</h3>
            <a href="${url}" class="btn download-btn" download="merged.pdf">
                <i class="fas fa-download"></i> Download PDF
            </a>
            <button class="btn secondary-btn" id="newMerge">
                <i class="fas fa-redo"></i> New Merge
            </button>
        `;
        
        filePreview.innerHTML = '';
        filePreview.appendChild(successMsg);
        
        document.getElementById('newMerge').addEventListener('click', () => {
            files = [];
            fileInput.value = '';
            updateFilePreview();
            mergeBtn.disabled = true;
            successMsg.remove();
        });
    }
    
    function showErrorMessage(error) {
        const errorMsg = document.createElement('div');
        errorMsg.className = 'error-message';
        errorMsg.innerHTML = `
            <i class="fas fa-exclamation-circle"></i>
            <h3>Error Merging PDFs</h3>
            <p>${error.message || 'Something went wrong'}</p>
            <button class="btn secondary-btn" id="tryAgain">
                <i class="fas fa-redo"></i> Try Again
            </button>
        `;
        
        filePreview.appendChild(errorMsg);
        
        document.getElementById('tryAgain').addEventListener('click', () => {
            errorMsg.remove();
        });
    }
});