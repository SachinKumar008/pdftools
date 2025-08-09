const sidebarTools = {
    organize: [
        { name: "Merge PDF", link: "merge-pdf" },
        { name: "Split PDF", link: "split-pdf" },
        { name: "Remove pages", link: "remove-pages" },
        { name: "Extract pages", link: "extract-pages" }
    ],
    convertToPdf: [
        { name: "JPG to PDF", link: "jpg-to-pdf" },
        { name: "WORD to PDF", link: "word-to-pdf" },
        { name: "PPT to PDF", link: "ppt-to-pdf" },
        { name: "EXCEL to PDF", link: "excel-to-pdf" }
    ],
    convertFromPdf: [
        { name: "PDF to JPG", link: "pdf-to-jpg" },
        { name: "PDF to WORD", link: "pdf-to-word" }
    ],
    optimize: [
        { name: "Compress PDF", link: "compress-pdf" },
        { name: "Repair PDF", link: "repair-pdf" }
    ]
};

function loadSidebar() {
    const sidebar = document.getElementById('sidebar');
    
    for (const [category, tools] of Object.entries(sidebarTools)) {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'sidebar-category';
        
        const title = document.createElement('div');
        title.className = 'category-title';
        title.textContent = category.replace(/([A-Z])/g, ' $1').toUpperCase();
        
        categoryDiv.appendChild(title);
        
        tools.forEach(tool => {
            const link = document.createElement('a');
            link.className = 'sidebar-link';
            link.href = tool.link;
            link.textContent = tool.name;
            categoryDiv.appendChild(link);
        });
        
        sidebar.appendChild(categoryDiv);
    }
}

document.addEventListener('DOMContentLoaded', loadSidebar);