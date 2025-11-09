// Sample cloud marketplace data
const services = [
    {
        id: 1,
        name: 'EC2 Instances',
        provider: 'AWS',
        category: 'compute',
        price: 'From $0.0116/hour',
        icon: '⚙️',
        description: 'Scalable computing capacity with flexible instance types',
        details: 'Amazon Elastic Compute Cloud (EC2) provides secure, resizable compute capacity in the cloud. Choose from various instance types optimized for different use cases including compute, memory, storage, and accelerated computing.',
        features: [
            'Auto-scaling capabilities',
            'Multiple instance types',
            'Spot instances for cost savings',
            'Dedicated hosts available',
            'Windows and Linux support'
        ]
    },
    {
        id: 2,
        name: 'Azure Virtual Machines',
        provider: 'Azure',
        category: 'compute',
        price: 'From $0.0096/hour',
        icon: '💻',
        description: 'On-demand computing resources with enterprise security',
        details: 'Create and deploy Windows and Linux virtual machines in seconds. Scale up or down on demand, and pay only for the compute resources you use.',
        features: [
            'Hybrid benefits',
            'Reserved instances',
            'Spot virtual machines',
            'Advanced security options',
            'Seamless integration with Azure services'
        ]
    },
    {
        id: 3,
        name: 'RDS Database',
        provider: 'AWS',
        category: 'database',
        price: 'From $12.41/month',
        icon: '🗄️',
        description: 'Managed relational database service',
        details: 'Amazon Relational Database Service (RDS) makes it easy to set up, operate, and scale a relational database in the cloud with cost-efficient and resizable capacity.',
        features: [
            'Automatic backups',
            'Multi-AZ deployments',
            'Read replicas',
            'Encryption at rest and in transit',
            'Automated patches and maintenance'
        ]
    },
    {
        id: 4,
        name: 'Cosmos DB',
        provider: 'Azure',
        category: 'database',
        price: 'From $0.25/hour',
        icon: '🌐',
        description: 'Globally distributed NoSQL database',
        details: 'Azure Cosmos DB is a fully managed NoSQL database for modern app development. Build with guaranteed speed at any scale, anywhere.',
        features: [
            'Multi-model support',
            'Global distribution',
            'Automatic data replication',
            'SLA-backed guarantees',
            'Supports SQL, MongoDB, and more'
        ]
    },
    {
        id: 5,
        name: 'BigQuery',
        provider: 'GCP',
        category: 'analytics',
        price: 'Pay per TB queried',
        icon: '📊',
        description: 'Serverless data warehouse for big data analytics',
        details: 'BigQuery is a fully managed, serverless data warehouse that enables super-fast SQL queries using the processing power of Google\'s infrastructure.',
        features: [
            'Real-time analytics',
            'Built-in machine learning',
            'Federated queries',
            'Data sharing capabilities',
            'Automatic scaling'
        ]
    },
    {
        id: 6,
        name: 'Synapse Analytics',
        provider: 'Azure',
        category: 'analytics',
        price: 'From $2.43/hour',
        icon: '📈',
        description: 'Enterprise analytics service with SQL and Spark',
        details: 'Azure Synapse Analytics brings together enterprise data warehousing and Big Data analytics with unlimited scale.',
        features: [
            'Integrated workspace',
            'SQL and Spark analytics',
            'Built-in AI capabilities',
            'Data security and compliance',
            'Pay-as-you-go pricing'
        ]
    },
    {
        id: 7,
        name: 'SageMaker',
        provider: 'AWS',
        category: 'ai-ml',
        price: 'From $0.25/hour',
        icon: '🤖',
        description: 'Fully managed machine learning service',
        details: 'Amazon SageMaker helps data scientists and developers prepare, build, train, and deploy high-quality machine learning models quickly.',
        features: [
            'Pre-built algorithms',
            'AutoML capabilities',
            'Notebook instances',
            'Model deployment and monitoring',
            'Built-in content governance'
        ]
    },
    {
        id: 8,
        name: 'Vertex AI',
        provider: 'GCP',
        category: 'ai-ml',
        price: 'Pay per prediction',
        icon: '🧠',
        description: 'Unified AI platform with AutoML and custom training',
        details: 'Vertex AI brings together Google Cloud\'s enterprise AI capabilities into a single, unified platform for building, deploying, and scaling AI models.',
        features: [
            'AutoML for any data type',
            'Custom training with Vertex AI Training',
            'Model Registry',
            'Online and batch predictions',
            'MLOps tools included'
        ]
    },
    {
        id: 9,
        name: 'S3 Storage',
        provider: 'AWS',
        category: 'storage',
        price: 'From $0.023/GB/month',
        icon: '📦',
        description: 'Object storage with unlimited scalability',
        details: 'Amazon Simple Storage Service (S3) is object storage built to store and retrieve any amount of data from anywhere on the internet.',
        features: [
            '99.999999999% durability',
            'Lifecycle management',
            'Cross-region replication',
            'Server-side encryption',
            'Fine-grained access controls'
        ]
    },
    {
        id: 10,
        name: 'Azure Blob Storage',
        provider: 'Azure',
        category: 'storage',
        price: 'From $0.018/GB/month',
        icon: '☁️',
        description: 'Massively scalable cloud object storage',
        details: 'Azure Blob Storage is Microsoft\'s massively scalable cloud object storage for unstructured data, including support for big data analytics.',
        features: [
            'Multiple storage tiers',
            'Automatic data replication',
            'Immutable storage option',
            'Data protection and recovery',
            'Lifecycle management'
        ]
    },
    {
        id: 11,
        name: 'CloudFront',
        provider: 'AWS',
        category: 'networking',
        price: 'From $0.085/GB',
        icon: '🌍',
        description: 'Fast, secure content delivery network',
        details: 'Amazon CloudFront is a content delivery network (CDN) service built for high performance, security, and developer convenience.',
        features: [
            'Global edge locations',
            'DDoS protection',
            'Real-time logs',
            'Cache customization',
            'Origin shield'
        ]
    },
    {
        id: 12,
        name: 'Azure CDN',
        provider: 'Azure',
        category: 'networking',
        price: 'From $0.087/GB',
        icon: '⚡',
        description: 'Content delivery with global reach',
        details: 'Azure Content Delivery Network (CDN) caches your content at strategically placed physical nodes to maximize throughput.',
        features: [
            'Extensive edge locations',
            'Dynamic site acceleration',
            'Raw logs',
            'Compression optimization',
            'Geo-filtering'
        ]
    }
];

let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    renderServices(services);
    setupEventListeners();
    updateFavoritesDisplay();
});

function renderServices(servicesToRender) {
    const servicesList = document.getElementById('servicesList');
    servicesList.innerHTML = '';

    if (servicesToRender.length === 0) {
        servicesList.innerHTML = '<div class="empty-state" style="grid-column: 1/-1;">No services found matching your filters.</div>';
        return;
    }

    servicesToRender.forEach(service => {
        const card = createServiceCard(service);
        servicesList.appendChild(card);
    });
}

function createServiceCard(service) {
    const isFavorite = favorites.some(fav => fav.id === service.id);
    const card = document.createElement('div');
    card.className = 'service-card';

    card.innerHTML = `
        <div class="service-header">
            <div class="service-icon">${service.icon}</div>
            <button class="favorite-btn ${isFavorite ? 'active' : ''}" data-id="${service.id}">
                ${isFavorite ? '❤️' : '🤍'}
            </button>
        </div>
        <h3 class="service-title">${service.name}</h3>
        <span class="service-provider">${service.provider}</span>
        <span class="service-category">${service.category.replace('-', ' & ').toUpperCase()}</span>
        <p class="service-description">${service.description}</p>
        <div class="service-price">${service.price}</div>
        <div class="service-actions">
            <button class="btn btn-primary" data-id="${service.id}">Learn More</button>
            <button class="btn btn-secondary" data-id="${service.id}">Compare</button>
        </div>
    `;

    // Event listeners for this card
    const learnMoreBtn = card.querySelector('.btn-primary');
    const compareBtn = card.querySelector('.btn-secondary');
    const favoriteBtn = card.querySelector('.favorite-btn');

    learnMoreBtn.addEventListener('click', () => openServiceModal(service));
    compareBtn.addEventListener('click', () => {
        alert('Compare feature - Coming soon!');
    });
    favoriteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFavorite(service);
        favoriteBtn.classList.toggle('active');
        favoriteBtn.textContent = favoriteBtn.classList.contains('active') ? '❤️' : '🤍';
    });

    return card;
}

function openServiceModal(service) {
    const modal = document.getElementById('serviceModal');
    const modalBody = document.getElementById('modalBody');

    const isFavorite = favorites.some(fav => fav.id === service.id);

    modalBody.innerHTML = `
        <div class="modal-header">
            <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 16px;">
                <div style="font-size: 40px;">${service.icon}</div>
                <div>
                    <h2 class="modal-title">${service.name}</h2>
                </div>
            </div>
        </div>

        <div class="modal-meta">
            <span class="modal-badge">Provider: ${service.provider}</span>
            <span class="modal-badge">Category: ${service.category.replace('-', ' & ').toUpperCase()}</span>
        </div>

        <div class="modal-section">
            <div class="modal-section-title">Pricing</div>
            <p style="font-size: 20px; color: #0066cc; font-weight: 600;">${service.price}</p>
        </div>

        <div class="modal-section">
            <div class="modal-section-title">Description</div>
            <p>${service.details}</p>
        </div>

        <div class="modal-section">
            <div class="modal-section-title">Key Features</div>
            <ul class="feature-list">
                ${service.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
        </div>

        <div style="display: flex; gap: 12px; margin-top: 24px;">
            <button class="btn btn-primary" style="flex: 1;">
                ${isFavorite ? '❤️ Remove from Favorites' : '🤍 Add to Favorites'}
            </button>
            <button class="btn btn-secondary" style="flex: 1;">Visit Provider</button>
        </div>
    `;

    const addToFavBtn = modalBody.querySelector('.btn-primary');
    addToFavBtn.addEventListener('click', () => {
        toggleFavorite(service);
        const newState = favorites.some(fav => fav.id === service.id);
        addToFavBtn.textContent = newState ? '❤️ Remove from Favorites' : '🤍 Add to Favorites';
    });

    modal.classList.add('active');
}

function toggleFavorite(service) {
    const index = favorites.findIndex(fav => fav.id === service.id);
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(service);
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
    updateFavoritesDisplay();
}

function updateFavoritesDisplay() {
    const favoritesList = document.getElementById('favoritesList');
    const noFavorites = document.getElementById('noFavorites');

    if (favorites.length === 0) {
        favoritesList.innerHTML = '';
        noFavorites.style.display = 'block';
    } else {
        noFavorites.style.display = 'none';
        favoritesList.innerHTML = '';
        favorites.forEach(service => {
            const card = createServiceCard(service);
            favoritesList.appendChild(card);
        });
    }
}

function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('data-section');

            document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
            document.getElementById(sectionId).classList.add('active');

            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Search and filters
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const providerFilter = document.getElementById('providerFilter');

    [searchInput, categoryFilter, providerFilter].forEach(element => {
        element.addEventListener('change', () => applyFilters());
        element.addEventListener('keyup', () => applyFilters());
    });

    // Modal close
    document.getElementById('serviceModal').addEventListener('click', function(e) {
        if (e.target === this) {
            this.classList.remove('active');
        }
    });

    document.querySelector('.modal-close').addEventListener('click', function() {
        document.getElementById('serviceModal').classList.remove('active');
    });
}

function applyFilters() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    const provider = document.getElementById('providerFilter').value;

    const filtered = services.filter(service => {
        const matchesSearch = service.name.toLowerCase().includes(searchTerm) ||
                            service.description.toLowerCase().includes(searchTerm);
        const matchesCategory = !category || service.category === category;
        const matchesProvider = !provider || service.provider === provider;

        return matchesSearch && matchesCategory && matchesProvider;
    });

    renderServices(filtered);
}
