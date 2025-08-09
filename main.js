// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    // Load popular tools
    fetchTools();
    
    // Set up event listeners
    document.getElementById('menuToggle').addEventListener('click', toggleSidebar);
    document.getElementById('closeSidebar').addEventListener('click', toggleSidebar);
});

function fetchTools() {
    // In a real app, this would fetch from an API
    const popularTools = [
        { name: 'JPG to PDF', icon: 'file-image', link: '/tools/jpg-to-pdf' },
        { name: 'Merge PDF', icon: 'file-pdf', link: '/tools/merge-pdf' },
        { name: 'Compress PDF', icon: 'compress', link: '/tools/compress-pdf' }
    ];
    
    const grid = document.querySelector('.tool-grid');
    popularTools.forEach(tool => {
        grid.appendChild(createToolCard(tool));
    });
}

function createToolCard(tool) {
    const card = document.createElement('div');
    card.className = 'tool-card';
    card.innerHTML = `
        <i class="fas fa-${tool.icon}"></i>
        <h3>${tool.name}</h3>
        <a href="${tool.link}" class="btn">Use Tool</a>
    `;
    return card;
}

function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('active');
}