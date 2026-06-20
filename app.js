// =========================================================
// 1. THE HANDBAG INVENTORY DATA
// =========================================================
const handbags = [
    {
        id: 1,
        name: "Classic Premium Leather Tote",
        price: 4500,
        category: "Tote",
        image: "images/bag1.jpg" 
    },
    {
        id: 2,
        name: "Elegant Blush Evening Clutch",
        price: 2800,
        category: "Clutch",
        image: "images/bag2.jpg"
    },
    {
        id: 3,
        name: "Luxury Champagne Backpack",
        price: 3900,
        category: "Backpack",
        image: "images/bag3.jpg"
    }
];

// =========================================================
// 2. DOM SELECTION
// =========================================================
const productGrid = document.querySelector(".product-grid");

// =========================================================
// 3. FUNCTION TO DYNAMICALLY INJECT CARDS INTO THE HTML
// =========================================================
function displayBags(bagArray) {
    productGrid.innerHTML = ""; // Clears the grid container
    
    bagArray.forEach(bag => {
        productGrid.innerHTML += `
            <div class="bag-card">
                <img src="${bag.image}" alt="${bag.name}" style="width:100%; border-radius:4px;">
                <h3 style="margin: 15px 0 5px 0; font-size: 1.1rem;">${bag.name}</h3>
                <p style="color: #1A1A1A; font-weight: bold; margin-bottom: 15px;">KES ${bag.price}</p>
                <button class="buy-btn" onclick="orderViaWhatsApp('${bag.name}', ${bag.price})">
                    Order via WhatsApp
                </button>
            </div>
        `;
    });
}

// Run the rendering function when the script loads
displayBags(handbags);


// =========================================================
// 4. STEP 3: WHATSAPP ORDER ROUTING LOGIC
// =========================================================
function orderViaWhatsApp(bagName, bagPrice) {
    const phoneNumber = "254712345678"; // Replace with her actual M-Pesa/WhatsApp number
    const customMessage = `Hi! I would like to purchase the *${bagName}* listed at *KES ${bagPrice}*. Is it currently available?`;
    
    // Encode spaces and special characters for a clean browser URL path
    const secureUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(customMessage)}`;
    
    // Open the WhatsApp message dynamically in a fresh browser tab
    window.open(secureUrl, '_blank');
}