// --- DATA: PRODUCTS WITH CUSTOM IMAGES ---

// 1. ORIGINAL IMAGES
const originalImages = {
    snake: "https://z-cdn-media.chatglm.cn/files/e799c575-1bed-4705-ae45-65a70137c0ea.jpeg?auth_key=1874723006-a337104f07534152953949acf209b300-0-dadfebba7800b26d4384338edcff1bc6",
    money: "https://z-cdn-media.chatglm.cn/files/2c9ca6a8-d79f-478f-b0d6-d79d5c2cf458.jpeg?auth_key=1874723006-355864fd7be14bb389e6f2cd0f390634-0-08b3e61a7d689d1f7a269575404e74cc",
    areca: "https://z-cdn-media.chatglm.cn/files/a0adb191-d002-450d-a623-818992dc60cb.jpeg?auth_key=1874723006-2f799b0b04884c04b33b477b65c5f742-0-5f06a19b9b7e7c2436b41a79bf231322",
    peace: "https://z-cdn-media.chatglm.cn/files/6ce7181c-b06c-4c8a-84f9-22aa0c488b56.jpeg?auth_key=1874723006-c821bcdfb1a24cb388078dd3b7b35a87-0-2ffb2f7ea3e83b30a1a8718ac563f7f5",
    rubber: "https://z-cdn-media.chatglm.cn/files/d40e45b0-cb79-4de6-b13b-35ea070320bb.jpeg?auth_key=1874723006-293ec249d2784912932008fea15155e8-0-e024ce7f28c19afc306f636b77cf8dc9",
    zz: "https://z-cdn-media.chatglm.cn/files/5a00a722-4052-4f43-933f-092455570d50.jpeg?auth_key=1874723006-e135413f1a774f6cb4560a69de523ee1-0-5c8db796473fee04e73b890eedf0e5be",
    aloe: "https://z-cdn-media.chatglm.cn/files/23e55d2a-d27b-4a37-a072-7248383e85ab.jpeg?auth_key=1874723006-80d4cec8e3e44f3a860218b1ccd5e8af-0-618d02731c19c7ab0aa6ed804a988e4d",
    spider: "https://z-cdn-media.chatglm.cn/files/57f760bc-978b-44f6-b534-28caa9905dcb.jpeg?auth_key=1874723006-97cf122263dd479aa32a320a315d6f2b-0-f03649f610bf42de5c7e23565ae8fbd9",
    jade: "https://z-cdn-media.chatglm.cn/files/7f30d8b8-fe3f-4342-9922-7f35dd25c6a6.jpeg?auth_key=1874729462-e8e52aa6ef8943a993e00f28731ceb95-0-15b2b9d69824168d48dcddf73f78eeb8"
};

// 2. NEW IMAGES
const newImages = {
    anthurium: "https://z-cdn-media.chatglm.cn/files/07b3844b-edf6-4dbc-b76c-305519bfcae8.jpeg?auth_key=1874723750-2c3ee324c76d4276a333c433c3b29005-0-df1ad3f0b7e15d1d2bd169e6fd95b579",
    boston: "https://z-cdn-media.chatglm.cn/files/411e7184-6f1e-4ee8-aecd-a1617d6acc0d.jpeg?auth_key=1874723750-91e87b03612f47fc9a3caf12a572eda2-0-b920674ad40a6c4d9c2c934378779917",
    philodendron: "https://z-cdn-media.chatglm.cn/files/87980600-d4e0-44d1-8e52-6622a7189824.jpeg?auth_key=1874723750-d86f0aad524548608c1ae83f30b0926d-0-a7638bd99ca71bc677fc30c0e79542a1",
    pothos: "https://z-cdn-media.chatglm.cn/files/f53fe494-9abc-47c7-9b37-678986823e79.jpeg?auth_key=1874723750-711c70df0b2d4c2e972bfd26b54b27d5-0-e0c763e2ab05c3bc42e8404748c009a6",
    syngonium: "https://z-cdn-media.chatglm.cn/files/9a2f0b6b-3900-45d1-9882-62a5f490306f.jpeg?auth_key=1874723750-195c0706c7604a5db0ea535b694c1820-0-04bb17f6d6e6ce6f645f3f24fc5c23db",
    luckyBamboo: "https://z-cdn-media.chatglm.cn/files/88a96b05-0412-4f62-b075-d46da08d8941.jpeg?auth_key=1874723750-ca407b8f40c54b18b81e944761e990bd-0-a9f54519624dfb2023fa94f32a80d18f",
    hibiscus: "https://z-cdn-media.chatglm.cn/files/6496cd57-dce6-42cd-a7d7-d27d206116fe.jpeg?auth_key=1874723750-063b4749c8204c709a4703a62743e1c3-0-3c5c6b4f458ff79ac8c81973fb3e6eab",
    // UPDATED ROSE IMAGE
    rose: "https://z-cdn-media.chatglm.cn/files/034629db-b132-416b-950b-0764b2cfd41e.jpeg?auth_key=1875046177-cdb4b00bf8f74275b1f9fb50e9864bbe-0-9242f58dae8cf30b03c3d7c8e8e59c82",
    bougainvillea: "https://z-cdn-media.chatglm.cn/files/0b77f484-5ad5-4c01-8eb3-c6843da874eb.jpeg?auth_key=1874723750-8ed469c9d6024061a102d17c6760d9b8-0-d3de113af0370422ddfb30cc3a0768c3",
    chamile: "https://z-cdn-media.chatglm.cn/files/e847f4a3-8049-4968-9c48-3684ec97750d.jpeg?auth_key=1874724778-b3d7ada42cfa44f194597a161d7b9418-0-99d067ca1de436f6ed177ab6bb9a5afe",
    tulsi: "https://z-cdn-media.chatglm.cn/files/93b8d94f-139e-4ba3-a8dd-630be53b15c5.jpeg?auth_key=1874724778-f9b55c3f51bb4ae2bec876d944376da4-0-a6f79403372f38c7f8b7ab28c09e0fbc",
    bonsai: "https://z-cdn-media.chatglm.cn/files/3a7ed521-59fd-4375-b5d9-4db281b6cbd2.jpeg?auth_key=1874724778-484628be1d624bd9bf6cf07637224f5f-0-9af93f580909baed7b7f6bad916fd319",
    fragipani: "https://z-cdn-media.chatglm.cn/files/73f267b9-e293-451f-aa5e-99486fe7e121.jpeg?auth_key=1874724778-f0e87524dd314914bbcbfc19d68c20e3-0-e4812572ee1a8fe9f7bcf401d66b950f",
    pomegrante: "https://z-cdn-media.chatglm.cn/files/65763cb4-6a8b-4663-a9d6-694725c0977b.jpeg?auth_key=1874724778-be7120a9eb894a14b1f87f4424262bac-0-f1894056d5563549a900ce5249d79d8e",
    lemon: "https://z-cdn-media.chatglm.cn/files/8af299d6-f982-4bef-870e-0d101bc15165.jpeg?auth_key=1874724778-11079517d0cb40128187019fab301169-0-31a5851d829559cdda830d6f9ff3dfb5",
    marigold: "https://z-cdn-media.chatglm.cn/files/e97c1a60-1b59-4f59-9c6a-edc57ef9f840.jpeg?auth_key=1874724778-fd39452da8774a1891c40c2cae7d48b8-0-041db1941c4ec6ca5710890dd1585e84",
    mogra: "https://z-cdn-media.chatglm.cn/files/4ecd1b34-4df9-46de-8b0b-65da8686bc3e.jpeg?auth_key=1874724778-54fdcede375e441a8413d73477fff0f0-0-1550c755290fa358f4899e7d75fb1c6f",
    tomato: "https://z-cdn-media.chatglm.cn/files/8329f382-a1af-4806-9e6e-c21c63d430b4.jpeg?auth_key=1874726733-10185162f7f04ed7b4ab958fc2595a41-0-0d0cee94725818b16d7ac750b43af87e",
    // *** UPDATED BRINJAL IMAGE HERE ***
    brinjal: "https://z-cdn-media.chatglm.cn/files/0247d88f-d179-49f1-993a-410cf3408b6a.jpeg?auth_key=1875673480-3cd2aa380de245e5992ab9f6e9563531-0-d68a962e87cb4884ef417aebd6fc5225",
    chilli: "https://z-cdn-media.chatglm.cn/files/6400c9bd-452c-4e2d-a05d-d61e0b6861ef.jpeg?auth_key=1874726733-101a276165bd4e7ab5441a5630ed187b-0-6b13a72bd4afcc5aecdc8244d815f2d7",
    sunflower: "https://z-cdn-media.chatglm.cn/files/b9f353e3-86a2-42c8-8acc-f1b84b3aa5b6.jpeg?auth_key=1874726733-fec99df8d0db4d83aa54b88af11e443e-0-d50ba26e2fb0a96ed658bfce32d11379",
    methi: "https://z-cdn-media.chatglm.cn/files/9f81782d-0b53-407d-ad2a-3f54c512872b.jpeg?auth_key=1874726733-565fc12ec57b4667901b18fbda8a17a8-0-c654f85bc125005b397562adfb12bd31",
    coriander: "https://z-cdn-media.chatglm.cn/files/f4883a09-6d4c-427a-a930-d3e7133d3c7d.jpeg?auth_key=1874726733-633051db2c3c40efa44aafd61d5d15b4-0-1e0e811903a1bac937bf41d07ebbf974",
    okra: "https://z-cdn-media.chatglm.cn/files/4c0a062f-c209-45f5-beb1-23ed54e15a30.jpeg?auth_key=1874726733-ee4fc6438a2349eb9722c0dc22816259-0-381de753aad36f8ee0361f05891bae04",
    spinach: "https://z-cdn-media.chatglm.cn/files/a2cc49ec-422a-4f38-9aa0-d33d5da1629c.jpeg?auth_key=1874726733-db8f158bb803486d8dc4770120a9328b-0-48c05d90f275bf8eb67e697fca59ca33",
    capsicum: "https://z-cdn-media.chatglm.cn/files/ffe1c9ea-615d-402e-9809-6add8413bf54.jpeg?auth_key=1874726733-4660980228be4616b5eefba820849268-0-613933b871cee09173ac28350c29182d"
};

// 3. TOOLS & FERTILIZERS
const toolsAndFertilizersImages = {
    khurpies: "https://z-cdn-media.chatglm.cn/files/7a96daca-80eb-47b2-b4fe-162d5ce9cfe8.jpeg?auth_key=1874727606-72e7287ce629487b8aaebce18828372f-0-1d6274fb9bbadd8c2cf9a1853a994708",
    shears: "https://z-cdn-media.chatglm.cn/files/1ceaff2e-cfc2-4ce5-9afc-1934af72918b.jpeg?auth_key=1874727606-35f5c4c02d904ec4ad29675ba9f1c908-0-fc27db65a0167ad4824a1744ab7222ec",
    wateringCan: "https://z-cdn-media.chatglm.cn/files/4aa6b922-092b-4d09-b3a1-8a04f9dcf53e.jpeg?auth_key=1874727606-5324a459ffcc4f66950b30355f31f53e-0-3addf1390251376323a5f0d35902e59c",
    sprayBottle: "https://z-cdn-media.chatglm.cn/files/4ab7d206-2fe3-4fe0-9f72-1eb6de41e88b.jpeg?auth_key=1874727606-8bd6898b2f4c404190d4e50a60a96b5b-0-b3db98c00d9962cbda03893327af037c",
    gloves: "https://z-cdn-media.chatglm.cn/files/3723c2d6-bb0f-4b02-a771-6dda7dfa37a9.jpeg?auth_key=1874727606-e30d62fbe7db445ea70514e372475f90-0-19401c09dcf61731798105cf65efeaf4",
    cocoPeat: "https://z-cdn-media.chatglm.cn/files/5e26e781-d59a-4aa4-8256-e3d76f4b1977.jpeg?auth_key=1874727606-5aeb88f342b14cf68d84fe3c98de2e4d-0-ff0b6702385c2cbdbd867d2c82ab9937",
    urea: "https://z-cdn-media.chatglm.cn/files/2c79dfce-d17b-479a-a35f-a0a18c6cb9d9.jpeg?auth_key=1874727606-60ace95807294da4aeb0d4ea65ba2928-0-d97cd7f614fb478ec08b812ce3fb27fc",
    vermicompost: "https://z-cdn-media.chatglm.cn/files/679c9d0b-a358-4095-bd1f-4f9aa7827ef9.jpeg?auth_key=1874727606-319f2327582b40f9aa2690637c57c5fb-0-2f26b21d8469774c0642abf8776c446b",
    mpk: "https://z-cdn-media.chatglm.cn/files/e6dc7412-556d-4a87-89b7-b685c7581798.jpeg?auth_key=1874727606-9be7bf97214d45729f444f6d28c882bb-0-2a312bab9707e2363be699bb1703db21"
};

// Merge all images
const customImages = { ...originalImages, ...newImages, ...toolsAndFertilizersImages };

const products = [
    // Indoor Plants
    { name: "Snake Plant", category: "Indoor", price: 199, rating: 4.8, imageKey: "snake" },
    { name: "Money Plant", category: "Indoor", price: 149, rating: 4.5, imageKey: "money" },
    { name: "Areca Palm", category: "Indoor", price: 199, rating: 4.7, imageKey: "areca" },
    { name: "Peace Lily", category: "Indoor", price: 250, rating: 4.6, imageKey: "peace" },
    { name: "Rubber Plant", category: "Indoor", price: 375, rating: 4.5, imageKey: "rubber" },
    { name: "ZZ Plant", category: "Indoor", price: 375, rating: 4.9, imageKey: "zz" },
    { name: "Aloe Vera", category: "Indoor", price: 185, rating: 4.4, imageKey: "aloe" },
    { name: "Spider Plant", category: "Indoor", price: 299, rating: 4.3, imageKey: "spider" },
    { name: "Jade Plant", category: "Indoor", price: 189, rating: 4.6, imageKey: "jade" },
    { name: "Anthurium", category: "Indoor", price: 450, rating: 4.8, imageKey: "anthurium" },
    { name: "Boston Fern", category: "Indoor", price: 149, rating: 4.5, imageKey: "boston" },
    { name: "Philodendron", category: "Indoor", price: 295, rating: 4.6, imageKey: "philodendron" },
    { name: "Golden Pothos", category: "Indoor", price: 299, rating: 4.7, imageKey: "pothos" },
    { name: "Syngonium", category: "Indoor", price: 399, rating: 4.5, imageKey: "syngonium" },
    { name: "Lucky Bamboo", category: "Indoor", price: 299, rating: 4.9, imageKey: "luckyBamboo" },
    
    // Outdoor/Flowering
    { name: "Hibiscus Red", category: "Outdoor", price: 155, rating: 4.5, imageKey: "hibiscus" },
    { name: "Rose Plant", category: "Outdoor", price: 167, rating: 4.6, imageKey: "rose" },
    { name: "Bougainvillea", category: "Outdoor", price: 150, rating: 4.4, imageKey: "bougainvillea" },
    { name: "Chamile Plant", category: "Herbal", price: 140, rating: 4.7, imageKey: "chamile" },
    { name: "Tulsi Plant", category: "Sacred", price: 110, rating: 4.9, imageKey: "tulsi" },
    { name: "Bonsai Plant", category: "Special", price: 199, rating: 5.0, imageKey: "bonsai" },
    { name: "Fragipani Plant", category: "Flowering", price: 189, rating: 4.6, imageKey: "fragipani" },
    { name: "Pomegrante Plant", category: "Fruit", price: 200, rating: 4.5, imageKey: "pomegrante" },
    { name: "Lemon Plant", category: "Fruit", price: 154, rating: 4.7, imageKey: "lemon" },
    { name: "Marigold Plant", category: "Flowering", price: 119, rating: 4.3, imageKey: "marigold" },
    { name: "Mogra Plant", category: "Fragrant", price: 139, rating: 4.8, imageKey: "mogra" },

    // Seeds
    { name: "Tomato Seeds", category: "Seeds", price: 540, rating: 4.2, imageKey: "tomato" },
    { name: "Sunflower Seeds", category: "Seeds", price: 105, rating: 4.5, imageKey: "sunflower" },
    { name: "Brinjal Seeds", category: "Seeds", price: 440, weight : "1 Kg", rating: 4.1, imageKey: "brinjal" },
    { name: "Chilli Seeds", category: "Seeds", price: 40,  weight : "1 Kg",rating: 4.3, imageKey: "chilli" },
    { name: "Methi Seeds", category: "Seeds", price: 150, weight : "1 Kg", rating: 4.5, imageKey: "methi" },
    { name: "Coriander Seeds", category: "Seeds", price: 130, weight : "1 Kg", rating: 4.2, imageKey: "coriander" },
    { name: "Okra Seeds", category: "Seeds", price: 249, weight : "1 Kg", rating: 4.0, imageKey: "okra" },
    { name: "Spinach Seeds", category: "Seeds", price: 220,  weight : "1 Kg",rating: 4.4, imageKey: "spinach" },
    { name: "Capsicum Seeds", category: "Seeds", price: 145, weight : "1 Kg", rating: 4.3, imageKey: "capsicum" },

    // Tools & Fertilizers
    { name: "Garden Khurpies", category: "Tools", price: 159, rating: 4.6, imageKey: "khurpies" },
    { name: "Pruning Shears", category: "Tools", price: 169, rating: 4.7, imageKey: "shears" },
    { name: "Watering Can 5L", category: "Tools", price: 154, rating: 4.8, imageKey: "wateringCan" },
    { name: "Spray Bottle 2L", category: "Tools", price: 99, rating: 4.3, imageKey: "sprayBottle" },
    { name: "Garden Gloves", category: "Tools", price: 199, rating: 4.5, imageKey: "gloves" },
    { name: "Coco Peat Brick", category: "Fertilizers", price: 195, rating: 4.4, weight : "1 Kg", imageKey: "cocoPeat" },
    { name: "Urea Fertilizer", category: "Fertilizers", price: 195, rating: 4.2, imageKey: "urea" },
    { name: "Vermicompost", category: "Fertilizers", price: 179, rating: 4.8, weight : "1 Kg", imageKey: "vermicompost" },
    { name: "MPK Fertilizer", category: "Fertilizers", price: 150, weight : "1 Kg", rating: 4.6, imageKey: "mpk" },
];

const grid = document.getElementById('products-anchor');
let isLoggedIn = false;

// --- RENDER & FILTER LOGIC ---
function renderProducts(filterText = "", categoryFilter = null) {
    grid.innerHTML = "";
    let count = 0;

    // Handle Category Filtering
    let filteredProducts = products;
    if (categoryFilter) {
        if(categoryFilter === 'Tools') {
            filteredProducts = products.filter(p => p.category === 'Tools' || p.category === 'Fertilizers');
        } else if (categoryFilter === 'Indoor') {
            filteredProducts = products.filter(p => 
                ['Indoor', 'Outdoor', 'Flowering', 'Herbal', 'Sacred', 'Special', 'Fruit', 'Fragrant'].includes(p.category)
            );
        } else {
            filteredProducts = products.filter(p => p.category === categoryFilter);
        }
        
        // Update Filter UI
        document.getElementById('filter-bar').style.display = 'flex';
        document.getElementById('active-filter-text').innerText = `Showing: ${categoryFilter === 'Tools' ? 'Tools & Fertilizers' : categoryFilter}`;
    } else {
        // Reset Filter UI
        document.getElementById('filter-bar').style.display = 'none';
    }

    // Text Search (Works inside category or globally)
    filteredProducts.forEach(product => {
        if(product.name.toLowerCase().includes(filterText.toLowerCase()) || product.category.toLowerCase().includes(filterText.toLowerCase())){
            const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
            
            let imgSrc;
            if (customImages[product.imageKey]) {
                imgSrc = customImages[product.imageKey];
            } else {
                if(product.category === "Seeds") imgSrc = "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=400&q=80";
                else if(product.category === "Tools") imgSrc = "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=400&q=80";
                else imgSrc = `https://picsum.photos/seed/${product.name}/300/300`;
            }

            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <div class="product-img-wrapper">
                    <img src="${imgSrc}" alt="${product.name}" class="product-img">
                </div>
                <div class="product-info">
                    <div class="product-tag">${product.category}</div>
                    <div class="product-title">${product.name}</div>
                    <div class="rating">${stars} <span>(${product.rating})</span></div>
                    ${product.weight ? `<div class="weight-info"><i class="fas fa-weight-hanging"></i> ${product.weight}</div>` : ''}
                    <div class="product-price-row">
                        <div class="product-price">₹${product.price}</div>
                    </div>
                    <div class="btn-group">
                        <button class="add-cart-btn" onclick="addToCart('${product.name}')">Add to Cart</button>
                        <button class="buy-now-btn" onclick="buyNow('${product.name}')">Buy Now</button>
                    </div>
                </div>
            `;
            grid.appendChild(card);
            count++;
        }
    });

    if(count === 0) {
        grid.innerHTML = "<div style='grid-column: 1/-1; text-align: center; padding: 40px; color: #777; background: white; border-radius: 8px;'>No products found matching your criteria.</div>";
    }
}

// --- CATEGORY CLICK FUNCTION ---
function filterProducts(category) {
    document.getElementById('products-anchor').scrollIntoView({behavior: 'smooth'});
    renderProducts("", category);
}

// Initialize
renderProducts();

// Search Logic
document.getElementById('searchInput').addEventListener('keyup', (e) => {
    renderProducts(e.target.value);
});

// --- AUTHENTICATION LOGIC ---
let cartCount = 0;
let currentUser = ""; // Store current user for API calls

function openModal(modalId) {
    document.getElementById(modalId).style.display = 'flex';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function switchModal(closeId, openId) {
    closeModal(closeId);
    openModal(openId);
}

async function handleSignIn() {
    const email = document.getElementById('signin-email').value;
    const pass = document.getElementById('signin-pass').value;
    
    if(email.length < 3 || pass.length < 3) {
        showToast("Please enter valid credentials.", "error");
        return;
    }

    // Send to Backend
    try {
        const response = await fetch('http://127.0.0.1:5000/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: email, password: pass })
        });
        const data = await response.json();

        if (response.ok) {
            isLoggedIn = true;
            currentUser = data.user;
            closeModal('signInModal');
            updateAuthUI(data.user);
            showToast("Login Successful!", "success");
        } else {
            showToast(data.error || "Login failed", "error");
        }
    } catch (error) {
        console.error(error);
        // Fallback for demo if backend is down
        showToast("Backend unreachable. Using demo mode.", "error");
        isLoggedIn = true;
        currentUser = email.split('@')[0];
        closeModal('signInModal');
        updateAuthUI(currentUser);
    }
}

async function handleSignUp() {
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const mobile = document.getElementById('signup-mobile').value;
    const pass = document.getElementById('signup-pass').value;

    if(name.length < 2 || mobile.length < 10 || pass.length < 4) {
        showToast("Please fill all fields correctly.", "error");
        return;
    }

    // Send to Backend
    try {
        const response = await fetch('http://127.0.0.1:5000/api/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: name, email: email, mobile: mobile, password: pass })
        });
        const data = await response.json();

        if (response.ok) {
            isLoggedIn = true;
            currentUser = data.user;
            closeModal('signUpModal');
            updateAuthUI(data.user);
            showToast("Account Created Successfully!", "success");
        } else {
            showToast(data.error || "Signup failed", "error");
        }
    } catch (error) {
        console.error(error);
        showToast("Backend unreachable. Using demo mode.", "error");
        isLoggedIn = true;
        currentUser = name;
        closeModal('signUpModal');
        updateAuthUI(name);
    }
}

function updateAuthUI(userIdentifier) {
    document.getElementById('auth-nav').style.display = 'none';
    document.getElementById('user-profile-nav').style.display = 'flex';
    document.getElementById('display-username').innerText = userIdentifier; 
}

function logoutUser() {
    isLoggedIn = false;
    currentUser = "";
    document.getElementById('auth-nav').style.display = 'flex';
    document.getElementById('user-profile-nav').style.display = 'none';
    showToast("Logged out successfully.", "success");
}

// --- CART & CHECKOUT LOGIC ---
function addToCart(itemName) {
    if(!isLoggedIn) {
        showToast("Please Login to add items to cart.", "error");
        openModal('signInModal');
        return;
    }
    cartCount++;
    document.getElementById('cart-count').innerText = cartCount;
    showToast(`${itemName} added to cart!`, "success");
    // Optional: Auto open checkout after a delay if user confirms? 
    // For now, let's just toast, or confirm via a gentle mechanism.
}

function buyNow(itemName) {
    if(!isLoggedIn) {
        showToast("Please Login to buy this item.", "error");
        openModal('signInModal');
        return;
    }
    openModal('checkoutModal');
}

async function placeOrder() {
    const address = document.getElementById('addressInput').value;
    if(address.length < 10) {
        showToast("Please enter a valid delivery address.", "error");
        return;
    }
    
    // Send to Backend
    try {
        const response = await fetch('http://127.0.0.1:5000/api/order', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: currentUser, address: address })
        });
        const data = await response.json();

        if (response.ok) {
            closeModal('checkoutModal');
            showToast("Order Placed Successfully via COD!", "success");
            cartCount = 0;
            document.getElementById('cart-count').innerText = 0;
            document.getElementById('addressInput').value = ""; // Reset form
        } else {
            showToast("Failed to place order.", "error");
        }
    } catch (error) {
        console.error(error);
        closeModal('checkoutModal');
        showToast("Order Placed Successfully (Demo Mode)!", "success");
        cartCount = 0;
        document.getElementById('cart-count').innerText = 0;
        document.getElementById('addressInput').value = "";
    }
}

// --- FEEDBACK FORM LOGIC ---
async function submitFeedback(event) {
    event.preventDefault();
    const name = document.getElementById('feedback-name').value;
    const email = document.getElementById('feedback-email').value;
    const rating = document.getElementById('feedback-rating').value;
    const message = document.getElementById('feedback-message').value;

    try {
        const response = await fetch('http://127.0.0.1:5000/api/feedback', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, rating, message })
        });
        
        if (response.ok) {
            showToast("Thank you for your valuable feedback!", "success");
            event.target.reset();
        } else {
            showToast("Error submitting feedback.", "error");
        }
    } catch (error) {
        console.error(error);
        showToast("Thank you for your feedback! (Demo)", "success");
        event.target.reset();
    }
}

// --- TOAST NOTIFICATION SYSTEM ---
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icon = type === 'success' ? '<i class="fas fa-check-circle"></i>' : '<i class="fas fa-exclamation-circle"></i>';
    
    toast.innerHTML = `${icon} <span>${message}</span>`;
    container.appendChild(toast);

    // Remove after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'fadeOut 0.5s forwards';
        toast.addEventListener('animationend', () => {
            toast.remove();
        });
    }, 3000);
}

// Close modals on outside click
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = "none";
    }
}