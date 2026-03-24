const MOCK_PROPERTIES = [
  { id: 1, user: "Sarah J.", location: "Brooklyn, NY", rent: 2400, rooms: 2, type: "Apartment", image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=400", prefLocation: "Manhattan, NY", prefRent: 2800, score: 95, chain: true },
  { id: 2, user: "Mike R.", location: "Queens, NY", rent: 1900, rooms: 1, type: "Studio", image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=400", prefLocation: "Brooklyn, NY", prefRent: 2200, score: 82, chain: false },
  { id: 3, user: "Elena W.", location: "Manhattan, NY", rent: 3100, rooms: 2, type: "Condo", image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=400", prefLocation: "Brooklyn, NY", prefRent: 2500, score: 88, chain: true },
  { id: 4, user: "David L.", location: "Jersey City, NJ", rent: 2100, rooms: 1, type: "Apartment", image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=400", prefLocation: "Queens, NY", prefRent: 2000, score: 70, chain: false }
];

const STORAGE_KEY = 'housing_swap_data';

function initData() {
  let data = JSON.parse(localStorage.getItem(STORAGE_KEY));
  if (!data) {
    data = {
      user: {
        name: "Alex Thompson",
        hasListing: true,
        property: {
          location: "Brooklyn, NY",
          rent: 2300,
          rooms: 2,
          type: "Apartment",
          prefLocation: "Manhattan, NY",
          prefRent: 3000
        }
      },
      requests: [
        { id: 101, propertyId: 3, status: 'pending', date: '2023-10-24' }
      ],
      messages: [
        { id: 101, propertyId: 3, content: "Hey! I saw your Brooklyn place. Are you interested in Manhattan?", sender: "Elena W.", timestamp: "10:30 AM", unread: true }
      ]
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }
  return data;
}

function getData() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY));
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function getParam(name) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(name);
}

// Navigation highlighting
document.addEventListener('DOMContentLoaded', () => {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  const links = document.querySelectorAll('nav a');
  links.forEach(link => {
    if (link.getAttribute('href') === path) link.classList.add('active');
  });
});