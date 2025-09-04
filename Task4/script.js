// Enhanced blog post data with 6 posts for each category
const blogPosts = [
    // Tech posts
    {
        id: 1,
        title: "Getting Started with React Hooks",
        category: "tech",
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        description: "Learn how to use React Hooks to simplify your functional components and manage state effectively.",
        date: "June 15, 2023"
    }, {
        id: 2,
        title: "CSS Grid vs Flexbox",
        category: "tech",
        image: "https://images.unsplash.com/photo-1643330683233-ff2ac89b002c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        description: "When to use CSS Grid and when to use Flexbox for your layout needs.",
        date: "June 5, 2023"
    }, {
        id: 3,
        title: "Introduction to TypeScript",
        category: "tech",
        image: "https://images.unsplash.com/photo-1581276879432-15e50529f34b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        description: "Why TypeScript is becoming essential for modern web development.",
        date: "March 22, 2023"
    }, {
        id: 4,
        title: "AI and Machine Learning Trends",
        category: "tech",
        image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        description: "The latest developments in artificial intelligence and machine learning.",
        date: "June 22, 2023"
    }, {
        id: 5,
        title: "Web Performance Optimization",
        category: "tech",
        image: "https://images.unsplash.com/photo-1563014959-7aaa83350992?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        description: "Best practices to make your website faster and more efficient.",
        date: "May 10, 2023"
    }, {
        id: 6,
        title: "The Future of Web Development",
        category: "tech",
        image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        description: "Exploring the upcoming trends and technologies in web development.",
        date: "April 28, 2023"
    },

    // Travel posts
    {
        id: 7,
        title: "My Journey to Bali",
        category: "travel",
        image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        description: "Exploring the beautiful island of Bali, from its stunning beaches to lush green rice terraces.",
        date: "May 28, 2023"
    }, {
        id: 8,
        title: "Hiking the Swiss Alps",
        category: "travel",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        description: "Breathtaking views and challenging trails in the heart of the Swiss Alps.",
        date: "May 15, 2023"
    }, {
        id: 9,
        title: "Safari in Kenya",
        category: "travel",
        image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1168&q=80",
        description: "An unforgettable experience witnessing wildlife in their natural habitat.",
        date: "February 18, 2023"
    }, {
        id: 10,
        title: "Exploring Icelandic Landscapes",
        category: "travel",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        description: "The breathtaking natural wonders of Iceland's unique geography.",
        date: "May 5, 2023"
    }, {
        id: 11,
        title: "Cultural Exploration in Japan",
        category: "travel",
        image: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        description: "Immersing myself in the rich traditions and modern wonders of Japan.",
        date: "April 20, 2023"
    }, {
        id: 12,
        title: "Mediterranean Cruise Adventure",
        category: "travel",
        image: "https://images.unsplash.com/photo-1599640842225-85d111c60e6b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
        description: "Sailing the blue waters of the Mediterranean and exploring coastal towns.",
        date: "March 30, 2023"
    },

    // Food posts
    {
        id: 13,
        title: "The Perfect Pizza Dough Recipe",
        category: "food",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        description: "After years of experimentation, I've finally perfected my homemade pizza dough recipe.",
        date: "April 12, 2023"
    }, {
        id: 14,
        title: "Vegan Baking Tips",
        category: "food",
        image: "https://images.unsplash.com/photo-1495147466023-ac5c588e2e94?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        description: "How to make delicious baked goods without any animal products.",
        date: "April 3, 2023"
    }, {
        id: 15,
        title: "Street Food in Bangkok",
        category: "food",
        image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        description: "Exploring the vibrant and delicious street food scene in Bangkok, Thailand.",
        date: "March 10, 2023"
    }, {
        id: 16,
        title: "Japanese Cuisine Masterclass",
        category: "food",
        image: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        description: "Learning the art of traditional Japanese cooking from master chefs.",
        date: "June 10, 2023"
    }, {
        id: 17,
        title: "Homemade Pasta Guide",
        category: "food",
        image: "https://media.istockphoto.com/id/903104324/photo/italian-food-home-made-pasta-ravioli-on-granite-background.jpg?b=1&s=612x612&w=0&k=20&c=Bw2WZqQftnaeogPjpr0ojFdL0ZjWQheK4rcpe3vRVq8=",
        description: "Step-by-step guide to making authentic Italian pasta from scratch.",
        date: "May 22, 2023"
    }, {
        id: 18,
        title: "Exploring Fusion Cuisine",
        category: "food",
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        description: "Combining flavors from different cultures to create unique culinary experiences.",
        date: "April 28, 2023"
    }
];

// App state
let currentPage = 1;
const postsPerPage = 6;
let currentCategory = 'all';
let currentSearchTerm = '';

// DOM elements
const blogGrid = document.getElementById('blog-grid');
const filterButtons = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('search-input');
const currentPageElement = document.getElementById('current-page');
const totalPagesElement = document.getElementById('total-pages');
const prevButton = document.getElementById('prev-btn');
const nextButton = document.getElementById('next-btn');

// Initialize the blog
function initBlog() {
    displayPosts();
    setupEventListeners();
    updatePagination();
}

// Display posts based on current filters and page
function displayPosts() {
    const filteredPosts = filterPosts();
    const paginatedPosts = paginatePosts(filteredPosts);

    blogGrid.innerHTML = '';

    if (paginatedPosts.length === 0) {
        blogGrid.innerHTML = '<p class="no-posts">No posts found. Try a different search or category.</p>';
        return;
    }

    paginatedPosts.forEach(post => {
        const postElement = createPostElement(post);
        blogGrid.appendChild(postElement);
    });
}

// Filter posts based on category and search term
function filterPosts() {
    return blogPosts.filter(post => {
        const matchesCategory = currentCategory === 'all' || post.category === currentCategory;
        const matchesSearch = post.title.toLowerCase().includes(currentSearchTerm.toLowerCase()) ||
            post.description.toLowerCase().includes(currentSearchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });
}

// Paginate the filtered posts
function paginatePosts(posts) {
    const startIndex = (currentPage - 1) * postsPerPage;
    const endIndex = startIndex + postsPerPage;
    return posts.slice(startIndex, endIndex);
}

// Create a post card element
function createPostElement(post) {
    const card = document.createElement('div');
    card.className = 'blog-card';

    card.innerHTML = `
                <img src="${post.image}" alt="${post.title}" class="card-image">
                <div class="card-content">
                    <span class="card-category ${post.category}">${post.category.charAt(0).toUpperCase() + post.category.slice(1)}</span>
                    <h3 class="card-title">${post.title}</h3>
                    <p class="card-description">${post.description}</p>
                    <div class="card-date">
                        <i class="far fa-calendar-alt"></i>
                        ${post.date}
                    </div>
                </div>
            `;

    return card;
}

// Update pagination controls
function updatePagination() {
    const filteredPosts = filterPosts();
    const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

    totalPagesElement.textContent = totalPages;
    currentPageElement.textContent = currentPage;

    prevButton.disabled = currentPage === 1;
    nextButton.disabled = currentPage === totalPages || totalPages === 0;
}

// Set up event listeners
function setupEventListeners() {
    // Category filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            currentCategory = button.dataset.category;
            currentPage = 1;
            displayPosts();
            updatePagination();
        });
    });

    // Search input
    searchInput.addEventListener('input', () => {
        currentSearchTerm = searchInput.value;
        currentPage = 1;
        displayPosts();
        updatePagination();
    });

    // Pagination buttons
    prevButton.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            displayPosts();
            updatePagination();
        }
    });

    nextButton.addEventListener('click', () => {
        const filteredPosts = filterPosts();
        const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

        if (currentPage < totalPages) {
            currentPage++;
            displayPosts();
            updatePagination();
        }
    });
}

// Initialize the blog when the page loads
document.addEventListener('DOMContentLoaded', initBlog);