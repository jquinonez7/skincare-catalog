/**
 * Data Catalog Project Starter Code - SEA Stage 2
 *
 * This file is where you should be doing most of your work. You should
 * also make changes to the HTML and CSS files, but we want you to prioritize
 * demonstrating your understanding of data structures, and you'll do that
 * with the JavaScript code you write in this file.
 *
 * The comments in this file are only to help you learn how the starter code
 * works. The instructions for the project are in the README. That said, here
 * are the three things you should do first to learn about the starter code:
 * - 1 - Change something small in index.html or style.css, then reload your
 *    browser and make sure you can see that change.
 * - 2 - On your browser, right click anywhere on the page and select
 *    "Inspect" to open the browser developer tools. Then, go to the "console"
 *    tab in the new window that opened up. This console is where you will see
 *    JavaScript errors and logs, which is extremely helpful for debugging.
 *    (These instructions assume you're using Chrome, opening developer tools
 *    may be different on other browsers. We suggest using Chrome.)
 * - 3 - Add another string to the titles array a few lines down. Reload your
 *    browser and observe what happens. You should see a fourth "card" appear
 *    with the string you added to the array, but a broken image.
 *
 */


// data - Latina-Owned Skincare Brand Products
// array of objects — each object is one skincare product
// fields: name, brand, founder, heritage, category,
//         benefits, keyIngredients, priceRange, availableAt, link

const products = [

  // FACE CLEANSERS 
  {
         
    name: "Superfood Cleanser",
    brand: "Youth To The People",
    founder: "Greg Gonzalez & Joe Cloyes",
    heritage: "Latino",
    category: "Face Cleanser",
    benefits: ["Brightening", "Anti-Aging", "Good For Oily Skin"],
    keyIngredients: ["Kale", "Spinach", "Green Tea", "Vitamin C"],
    priceRange: "$$",
    availableAt: ["Sephora", "Ulta"],
    link: "https://www.youthtothepeople.com"  
  },
  {
         
    name: "Papaya + Enzymes Whipped Cleanser",
    brand: "Joaquina Botánica",
    founder: "Giovanna Campagna",
    heritage: "Colombian-American",
    category: "Face Cleanser",
    benefits: ["Brightening", "Reduces Large Pores", "Reduces Irritation"],
    keyIngredients: ["Papaya Enzyme", "Aloe Vera", "Glycerin", "Chamomile"],
    priceRange: "$$",
    availableAt: ["Sephora"],
    link: "https://www.instagram.com/joaquinabotanica/"
  },
  {
         
    name: "Regenerating Cleanser",
    brand: "Tata Harper",
    founder: "Tata Harper",
    heritage: "Colombian",
    category: "Face Cleanser",
    benefits: ["Anti-Aging", "Brightening", "Reduces Irritation"],
    keyIngredients: ["Pomegranate", "BHA", "White Willow Bark", "Aloe"],
    priceRange: "$$$$",
    availableAt: ["Sephora", "Neiman Marcus"],
    link: "https://tataharperskincare.com"
  },
  {
         
    name: "Magic Gel-to-Milk Cleanser",
    brand: "Honest Beauty",
    founder: "Jessica Alba",
    heritage: "Mexican-American",
    category: "Face Cleanser",
    benefits: ["Reduces Irritation", "Good For Oily Skin"],
    keyIngredients: ["Aloe Vera", "Chamomile", "Glycerin", "Cucumber"],
    priceRange: "$$",
    availableAt: ["Ulta", "Target"],
    link: "https://honest.com"
  },
  {
         
    name: "Cactus Flower Exfoliating Cleanser",
    brand: "Nopalera",
    founder: "Sandra Velasquez",
    heritage: "Mexican-American",
    category: "Face Cleanser",
    benefits: ["Brightening", "Reduces Large Pores", "Good For Oily Skin", "Acne Fighting"],
    keyIngredients: ["Nopal Cactus", "Shea Butter", "Coconut Oil", "Vitamin E"],
    priceRange: "$$",
    availableAt: ["Sephora", "Ulta"],
    link: "https://nopalera.co"
  },

  //  TONERS 
  {
         
    name: "Kombucha + 11% AHA Power Toner",
    brand: "Youth To The People",
    founder: "Greg Gonzalez & Joe Cloyes",
    heritage: "Latino",
    category: "Toner",
    benefits: ["Brightening", "Reduces Large Pores", "Anti-Aging"],
    keyIngredients: ["Kombucha", "Glycolic Acid", "Lactic Acid", "Niacinamide"],
    priceRange: "$$$",
    availableAt: ["Sephora", "Ulta"],
    link: "https://www.youthtothepeople.com"
  },
  {
         
    name: "Pore Refining Toner",
    brand: "Hyper Skin",
    founder: "Desiree Verdejo",
    heritage: "Puerto Rican & African American",
    category: "Toner",
    benefits: ["Good For Oily Skin", "Reduces Large Pores", "Brightening", "Acne Fighting"],
    keyIngredients: ["Niacinamide", "Witch Hazel", "Salicylic Acid", "Glycerin"],
    priceRange: "$$",
    availableAt: ["Sephora", "Nordstrom"],
    link: "https://hyperskin.com"
  },
  {
         
    name: "Resurfacing Toner",
    brand: "Tata Harper",
    founder: "Tata Harper",
    heritage: "Colombian",
    category: "Toner",
    benefits: ["Brightening", "Anti-Aging", "Reduces Large Pores"],
    keyIngredients: ["AHA", "BHA", "Pomegranate", "White Willow Bark"],
    priceRange: "$$$$",
    availableAt: ["Sephora", "Neiman Marcus"],
    link: "https://tataharperskincare.com"
  },
  {
         
    name: "Vamigas Brightening Toner",
    brand: "Vamigas",
    founder: "Ann Dunning & Christine Candelaria",
    heritage: "Latina",
    category: "Toner",
    benefits: ["Brightening", "Reduces Irritation", "Redness Reducing"],
    keyIngredients: ["Hibiscus", "Aloe Vera", "Rose Water", "Vitamin C"],
    priceRange: "$$",
    availableAt: ["Independent"],
    link: "https://www.nordstrom.com/browse/beauty?filterByBrand=vamigas&srsltid=AfmBOoqaCMvWtJsbuuBuRViDJaZ4qDYaCCbON7vXdMNCPfO60E9yDZ1J"
  },

  //  SERUMS 
  {
         
    name: "Hyper Clear Brightening Serum",
    brand: "Hyper Skin",
    founder: "Desiree Verdejo",
    heritage: "Puerto Rican & African American",
    category: "Serum",
    benefits: ["Brightening", "Anti-Aging", "Reduces Large Pores", "Good For Oily Skin"],
    keyIngredients: ["Vitamin C", "Niacinamide", "Kojic Acid", "Turmeric"],
    priceRange: "$$",
    availableAt: ["Sephora", "Nordstrom"],
    link: "https://hyperskin.com"
  },
  {
         
    name: "That JLo Glow Serum",
    brand: "JLo Beauty",
    founder: "Jennifer Lopez",
    heritage: "Puerto Rican",
    category: "Serum",
    benefits: ["Anti-Aging", "Brightening", "Reduces Irritation"],
    keyIngredients: ["Olive Squalane", "Hyaluronic Acid", "Niacinamide", "Peptides"],
    priceRange: "$$$",
    availableAt: ["Sephora", "Ulta"],
    link: "https://jlobeauty.com"
  },
  {
         
    name: "Claro Que C Vitamin C Glow Serum",
    brand: "Dezi Skin",
    founder: "Desi Perkins",
    heritage: "Mexican-American",
    category: "Serum",
    benefits: ["Brightening", "Anti-Aging", "Reduces Large Pores"],
    keyIngredients: ["Vitamin C", "Ferulic Acid", "Hyaluronic Acid", "Niacinamide"],
    priceRange: "$$",
    availableAt: ["Sephora"],
    link: "https://deziskin.com"
  },
  {
         
    name: "Resurfacing Serum",
    brand: "Tata Harper",
    founder: "Tata Harper",
    heritage: "Colombian",
    category: "Serum",
    benefits: ["Anti-Aging", "Brightening", "Reduces Large Pores"],
    keyIngredients: ["AHA", "BHA", "Pomegranate Enzymes", "White Willow Bark"],
    priceRange: "$$$$",
    availableAt: ["Sephora", "Neiman Marcus"],
    link: "https://tataharperskincare.com"
  },
  {
         
    name: "Sun Dose Self Tanning Face Drops",
    brand: "Elaluz",
    founder: "Camila Coelho",
    heritage: "Brazilian",
    category: "Serum",
    benefits: ["Brightening", "Anti-Aging"],
    keyIngredients: ["DHA", "Vitamin C", "Hyaluronic Acid", "Camu Camu"],
    priceRange: "$$$",
    availableAt: ["Sephora"],
    link: "https://elaluz.com"
  },

  //  DAY MOISTURIZERS 
  {
         
    name: "That Limitless Glow SPF 30",
    brand: "JLo Beauty",
    founder: "Jennifer Lopez",
    heritage: "Puerto Rican",
    category: "Day Moisturizer",
    benefits: ["Anti-Aging", "Brightening", "Reduces Irritation"],
    keyIngredients: ["SPF 30", "Olive Squalane", "Hyaluronic Acid", "Niacinamide"],
    priceRange: "$$$",
    availableAt: ["Sephora", "Ulta"],
    link: "https://jlobeauty.com"
  },
  {
         
    name: "Isle Glow Face Lotion SPF 45",
    brand: "Cay Skin",
    founder: "Winnie Harlow",
    heritage: "Caribbean",
    category: "Day Moisturizer",
    benefits: ["Brightening", "Reduces Irritation", "Good For Oily Skin"],
    keyIngredients: ["SPF 45", "Sea Moss", "Mango Butter", "Niacinamide"],
    priceRange: "$$",
    availableAt: ["Sephora", "Ulta"],
    link: "https://cayskin.com"
  },
  {
         
    name: "Calm On Moisturizer SPF 30",
    brand: "Honest Beauty",
    founder: "Jessica Alba",
    heritage: "Mexican-American",
    category: "Day Moisturizer",
    benefits: ["Reduces Irritation", "Redness Reducing"],
    keyIngredients: ["SPF 30", "Aloe Vera", "Chamomile", "Hyaluronic Acid"],
    priceRange: "$$",
    availableAt: ["Ulta", "Target"],
    link: "https://honest.com"
  },
  {
         
    name: "On The Daily Hydrating Cream SPF 30",
    brand: "Elaluz",
    founder: "Camila Coelho",
    heritage: "Brazilian",
    category: "Day Moisturizer",
    benefits: ["Brightening", "Anti-Aging", "Reduces Irritation"],
    keyIngredients: ["SPF 30", "Camu Camu", "Hyaluronic Acid", "Vitamin E"],
    priceRange: "$$$",
    availableAt: ["Sephora"],
    link: "https://elaluz.com"
  },

  //  NIGHT MOISTURIZERS 
  {
         
    name: "Beautifying Face Oil",
    brand: "Tata Harper",
    founder: "Tata Harper",
    heritage: "Colombian",
    category: "Night Moisturizer",
    benefits: ["Anti-Aging", "Brightening", "Reduces Irritation"],
    keyIngredients: ["Rosehip Oil", "Camellia Oil", "Evening Primrose", "Vitamin E"],
    priceRange: "$$$$",
    availableAt: ["Sephora", "Neiman Marcus"],
    link: "https://tataharperskincare.com"
  },
  {
         
    name: "Herbal Face Oil",
    brand: "Brujita Skincare",
    founder: "Leah Guerrero",
    heritage: "Latina",
    category: "Night Moisturizer",
    benefits: ["Anti-Aging", "Reduces Irritation", "Brightening"],
    keyIngredients: ["Rosehip Oil", "Jojoba Oil", "Calendula", "Lavender"],
    priceRange: "$",
    availableAt: ["Independent"],
    link: "https://brujitaskincare.com"
  },
  {
         
    name: "Vamigas Overnight Recovery Oil",
    brand: "Vamigas",
    founder: "Ann Dunning & Christine Candelaria",
    heritage: "Latina",
    category: "Night Moisturizer",
    benefits: ["Anti-Aging", "Brightening", "Reduces Irritation"],
    keyIngredients: ["Maracuja Oil", "Sea Buckthorn", "Rosehip", "Vitamin C"],
    priceRange: "$$",
    availableAt: ["Independent"],
    link: "https://www.nordstrom.com/browse/beauty?filterByBrand=vamigas&srsltid=AfmBOoqaCMvWtJsbuuBuRViDJaZ4qDYaCCbON7vXdMNCPfO60E9yDZ1J"
  },
  {
         
    name: "Overnight Serum Facial Oil",
    brand: "Joanna Vargas",
    founder: "Joanna Vargas",
    heritage: "Latina",
    category: "Night Moisturizer",
    benefits: ["Anti-Aging", "Brightening", "Reduces Irritation"],
    keyIngredients: ["Sea Buckthorn", "Avocado Oil", "Vitamin C", "Peptides"],
    priceRange: "$$$",
    availableAt: ["Sephora", "joannavargas.com"],
    link: "https://joannavargas.com"
  },

  //  GENERAL MOISTURIZERS 
  {
         
    name: "Superfood Air-Whip Moisture Cream",
    brand: "Youth To The People",
    founder: "Greg Gonzalez & Joe Cloyes",
    heritage: "Latino",
    category: "General Moisturizer",
    benefits: ["Brightening", "Anti-Aging", "Reduces Irritation"],
    keyIngredients: ["Hyaluronic Acid", "Kale", "Spinach", "Adaptogen Blend"],
    priceRange: "$$$",
    availableAt: ["Sephora", "Ulta"],
    link: "https://www.youthtothepeople.com"
  },
  {
         
    name: "Magic Beauty Balm",
    brand: "Honest Beauty",
    founder: "Jessica Alba",
    heritage: "Mexican-American",
    category: "General Moisturizer",
    benefits: ["Reduces Irritation", "Anti-Aging"],
    keyIngredients: ["Shea Butter", "Coconut Oil", "Vitamin E", "Aloe"],
    priceRange: "$$",
    availableAt: ["Ulta", "Target"],
    link: "https://honest.com"
  },
  {
         
    name: "Positive Light Tinted Moisturizer",
    brand: "Rare Beauty",
    founder: "Selena Gomez",
    heritage: "Mexican-American",
    category: "General Moisturizer",
    benefits: ["Brightening", "Reduces Irritation"],
    keyIngredients: ["Hyaluronic Acid", "Vitamin C", "Niacinamide", "SPF 20"],
    priceRange: "$$",
    availableAt: ["Sephora"],
    link: "https://rarebeauty.com"
  },
  {
         
    name: "LUCE Daily Glow Moisturizer",
    brand: "LUCE Beauty",
    founder: "Sandra Lavie",
    heritage: "Colombian-American",
    category: "General Moisturizer",
    benefits: ["Brightening", "Anti-Aging", "Reduces Irritation"],
    keyIngredients: ["Hyaluronic Acid", "Vitamin C", "Niacinamide", "Peptides"],
    priceRange: "$",
    availableAt: ["lucebeauty.com"],
    link: "https://lucebeauty.com"
  },

  //  EXFOLIATORS 
  {
         
    name: "Fade & Glow AHA Mask",
    brand: "Hyper Skin",
    founder: "Desiree Verdejo",
    heritage: "Puerto Rican & African American",
    category: "Exfoliator",
    benefits: ["Brightening", "Reduces Large Pores", "Anti-Aging", "Good For Oily Skin"],
    keyIngredients: ["Glycolic Acid", "Lactic Acid", "Turmeric", "Niacinamide"],
    priceRange: "$$",
    availableAt: ["Sephora", "Nordstrom"],
    link: "https://hyperskin.com"
  },
  {
         
    name: "Cactus Flower Exfoliating Bar",
    brand: "Nopalera",
    founder: "Sandra Velasquez",
    heritage: "Mexican-American",
    category: "Exfoliator",
    benefits: ["Brightening", "Reduces Large Pores", "Good For Oily Skin"],
    keyIngredients: ["Nopal Cactus", "Pumice", "Coconut Oil", "Shea Butter"],
    priceRange: "$$",
    availableAt: ["Sephora", "Ulta"],
    link: "https://nopalera.co"
  },
  {
         
    name: "Resurfacing Mask",
    brand: "Tata Harper",
    founder: "Tata Harper",
    heritage: "Colombian",
    category: "Exfoliator",
    benefits: ["Brightening", "Anti-Aging", "Reduces Large Pores"],
    keyIngredients: ["AHA", "Pomegranate Enzymes", "Pink Clay", "Vitamin C"],
    priceRange: "$$$$",
    availableAt: ["Sephora", "Neiman Marcus"],
    link: "https://tataharperskincare.com"
  },
  {
         
    name: "Exfoliating Body Polish",
    brand: "Vamigas",
    founder: "Ann Dunning & Christine Candelaria",
    heritage: "Latina",
    category: "Exfoliator",
    benefits: ["Brightening", "Reduces Large Pores", "Good For Oily Skin", "Acne Fighting"],
    keyIngredients: ["Sugar", "Coffee", "Coconut Oil", "Vitamin E"],
    priceRange: "$$",
    availableAt: ["Independent"],
    link: "https://www.nordstrom.com/browse/beauty?filterByBrand=vamigas&srsltid=AfmBOoqaCMvWtJsbuuBuRViDJaZ4qDYaCCbON7vXdMNCPfO60E9yDZ1J"
  },

  //  FACE MASKS 
  {
         
    name: "Superkind Transforming Mask",
    brand: "Youth To The People",
    founder: "Greg Gonzalez & Joe Cloyes",
    heritage: "Latino",
    category: "Face Mask",
    benefits: ["Anti-Aging", "Reduces Irritation", "Brightening"],
    keyIngredients: ["Oat", "Hyaluronic Acid", "Vitamin C", "Peptides"],
    priceRange: "$$$",
    availableAt: ["Sephora", "Ulta"],
    link: "https://www.youthtothepeople.com"
  },
  {
         
    name: "Flashmasque Hydrating Sheet Mask",
    brand: "Joanna Vargas",
    founder: "Joanna Vargas",
    heritage: "Latina",
    category: "Face Mask",
    benefits: ["Reduces Irritation", "Anti-Aging", "Brightening"],
    keyIngredients: ["Hyaluronic Acid", "Vitamin C", "Aloe", "Green Tea"],
    priceRange: "$$$",
    availableAt: ["Sephora"],
    link: "https://joannavargas.com"
  },
  {
         
    name: "Clay Mask",
    brand: "Brujita Skincare",
    founder: "Leah Guerrero",
    heritage: "Latina",
    category: "Face Mask",
    benefits: ["Good For Oily Skin", "Reduces Large Pores", "Brightening", "Acne Fighting"],
    keyIngredients: ["Kaolin Clay", "Bentonite", "Tea Tree Oil", "Lavender"],
    priceRange: "$",
    availableAt: ["Independent"],
    link: "https://brujitaskincare.com"
  },
  {
         
    name: "Vamigas Brightening Mask",
    brand: "Vamigas",
    founder: "Ann Dunning & Christine Candelaria",
    heritage: "Latina",
    category: "Face Mask",
    benefits: ["Brightening", "Anti-Aging", "Reduces Irritation"],
    keyIngredients: ["Papaya Enzyme", "Turmeric", "Honey", "Vitamin C"],
    priceRange: "$$",
    availableAt: ["Independent"],
    link: "https://www.nordstrom.com/browse/beauty?filterByBrand=vamigas&srsltid=AfmBOoqaCMvWtJsbuuBuRViDJaZ4qDYaCCbON7vXdMNCPfO60E9yDZ1J"
  },

  //  EYE MOISTURIZERS 
  {
         
    name: "Eye Candy Eye Cream",
    brand: "Dezi Skin",
    founder: "Desi Perkins",
    heritage: "Mexican-American",
    category: "Eye Moisturizer",
    benefits: ["Anti-Aging", "Brightening", "Reduces Irritation"],
    keyIngredients: ["Peptides", "Caffeine", "Hyaluronic Acid", "Vitamin C"],
    priceRange: "$$",
    availableAt: ["Sephora"],
    link: "https://deziskin.com"
  },
  {
         
    name: "Eye Cream",
    brand: "Joanna Vargas",
    founder: "Joanna Vargas",
    heritage: "Latina",
    category: "Eye Moisturizer",
    benefits: ["Anti-Aging", "Brightening", "Reduces Irritation"],
    keyIngredients: ["Caffeine", "Peptides", "Hyaluronic Acid", "Vitamin C"],
    priceRange: "$$$",
    availableAt: ["Sephora"],
    link: "https://joannavargas.com"
  },
  {
         
    name: "Depuff Eye Gel",
    brand: "Honest Beauty",
    founder: "Jessica Alba",
    heritage: "Mexican-American",
    category: "Eye Moisturizer",
    benefits: ["Anti-Aging", "Reduces Irritation"],
    keyIngredients: ["Caffeine", "Aloe", "Hyaluronic Acid", "Cucumber"],
    priceRange: "$$",
    availableAt: ["Ulta", "Target"],
    link: "https://honest.com"
  },
  {
         
    name: "Bright Eye Cream",
    brand: "Tata Harper",
    founder: "Tata Harper",
    heritage: "Colombian",
    category: "Eye Moisturizer",
    benefits: ["Anti-Aging", "Brightening", "Reduces Large Pores"],
    keyIngredients: ["Caffeine", "Peptides", "Vitamin C", "Rosehip"],
    priceRange: "$$$$",
    availableAt: ["Sephora", "Neiman Marcus"],
    link: "https://tataharperskincare.com"
  },

  //  FACIAL TREATMENTS 
  {
         
    name: "SPF 50 Daily Defense",
    brand: "Hyper Skin",
    founder: "Desiree Verdejo",
    heritage: "Puerto Rican & African American",
    category: "Facial Treatment",
    benefits: ["Anti-Aging", "Brightening", "Reduces Irritation"],
    keyIngredients: ["SPF 50", "Niacinamide", "Vitamin C", "Hyaluronic Acid"],
    priceRange: "$$",
    availableAt: ["Sephora", "Nordstrom"],
    link: "https://hyperskin.com"
  },
  {
         
    name: "Dew Me Over Facial Mist",
    brand: "Dezi Skin",
    founder: "Desi Perkins",
    heritage: "Mexican-American",
    category: "Facial Treatment",
    benefits: ["Brightening", "Reduces Irritation", "Redness Reducing"],
    keyIngredients: ["Rose Water", "Hyaluronic Acid", "Aloe", "Vitamin C"],
    priceRange: "$$",
    availableAt: ["Sephora"],
    link: "https://deziskin.com"
  },
  {
         
    name: "Eden Brightening Treatment",
    brand: "Joanna Vargas",
    founder: "Joanna Vargas",
    heritage: "Latina",
    category: "Facial Treatment",
    benefits: ["Brightening", "Anti-Aging", "Reduces Large Pores"],
    keyIngredients: ["Vitamin C", "Niacinamide", "AHA", "Peptides"],
    priceRange: "$$$",
    availableAt: ["Sephora"],
    link: "https://joannavargas.com"
  },
  {
         
    name: "Nopalera Body Treatment Oil",
    brand: "Nopalera",
    founder: "Sandra Velasquez",
    heritage: "Mexican-American",
    category: "Facial Treatment",
    benefits: ["Anti-Aging", "Brightening", "Reduces Irritation"],
    keyIngredients: ["Nopal Cactus", "Jojoba Oil", "Vitamin E", "Rosehip"],
    priceRange: "$$",
    availableAt: ["Sephora", "Ulta"],
    link: "https://nopalera.co"
  }

];

//function that displays cards
function showCards() {
  //list starts with all products
  let list = products;

  // CATEGORY FILTER 
  // document.getElementById("category-filter") finds the dropdown in the HTML by its id
  // .value grabs whatever option the user currently has selected
  const selected = document.getElementById("category-filter").value;
 
  // only run the filter if user picked a specific category
  if (selected !== "All") {
    // .filter() loops through every product and keeps it if the condition returns true
    // product.category === selected, checks if the product's category matches the dropdown value
    list = list.filter(product => product.category === selected);
  }
 
  // SEARCH FILTER 
  // .value.toLowerCase() grabs the search input and makes it lowercase for case-insensitive matching
  const query = document.getElementById("search-input").value.toLowerCase();
 
  // only run if the search box is not empty
  if (query !== "") {
    // .filter() keeps products where the query appears in name, brand, OR founder
    // .toLowerCase().includes(query) checks if the field contains the search term
    list = list.filter(product =>
      product.name.toLowerCase().includes(query) ||
      product.brand.toLowerCase().includes(query) ||
      product.founder.toLowerCase().includes(query)
    );

    console.log(list);
  }

  // REVERSE SEARCH FILTER 
  const reverseQuery = document.getElementById("reverse-search").value.toLowerCase();
 
  if (reverseQuery !== "") {
    list = list.filter(product =>
      !product.name.toLowerCase().includes(reverseQuery) &&
      !product.brand.toLowerCase().includes(reverseQuery) &&
      !product.founder.toLowerCase().includes(reverseQuery)
    );
    console.log(list);
  }

  // BENEFIT FILTER
  // querySelectorAll grabs every checkbox inside the benefit-filters division
  // and stores them all in a variable called checkboxes
  const checkboxes = document.querySelectorAll("#benefit-filters input[type='checkbox']");

  // start with an empty array, this is where the checked benefits will go
  const checked = [];

  // loop through every checkbox
  // if it's checked, push its value into the checked array
  for (let i = 0; i < checkboxes.length; i++) {
    if (checkboxes[i].checked) checked.push(checkboxes[i].value);
  }

  // only run the filter if at least one box is checked
  if (checked.length > 0) {
    // .filter() goes through every product and passes it through a condition
    // checked.every() loops through each selected benefit
    // .includes() checks if that benefit exists in the product's benefits array
    // .every() returns a boolean, true means the product has ALL selected benefits, false means it's missing at least one
    // true = keep it, false = filter it out
    list = list.filter(product =>
      checked.every(benefit => product.benefits.includes(benefit))
    );
  }

  // render cards
  // find the card container div in the HTML
  const cardContainer = document.getElementById("card-container");
  cardContainer.innerHTML = "";

  // loop through every product in the filtered list
  // and build a card for each one
  for (const product of list) {
    // create a new empty div element for this card
    const card = document.createElement("div");
    // add the "card" CSS class so it gets styled correctly
    card.classList.add("card");
    // fill the card with HTML using template literals 
    card.innerHTML = `
      <div class="card-content">
        <h2>${product.name}</h2>
        <p class="brand">${product.brand}</p>
        <p class="founder">By ${product.founder} · ${product.heritage}</p>
        <span class="category-badge">${product.category}</span>
        <div class="ingredients">
          <strong>Key Ingredients:</strong> ${product.keyIngredients.join(", ")}
        </div>
        <div class="benefits">
          ${product.benefits.map(b => `<span class="tag benefit">${b}</span>`).join("")}
        </div>
        <p class="price">${product.priceRange} · ${product.availableAt.join(", ")}</p>
        <a href="${product.link}" target="_blank" class="visit-btn">Learn More</a>
      </div>
    `;
    // add the completed card to the card container in the HTML
    cardContainer.appendChild(card);
  }

  if (list.length === 0) {
    cardContainer.innerHTML = "No products found.";
  }

}

// called every time the user types in the search box
function searchProducts() {
  showCards();
}

// called every time the user picks a category from the dropdown
function filterByCategory() {
  showCards();
}
// called every time the user checks or unchecks a benefit checkbox
function filterByBenefit() {
  showCards();
}

// load cards when page opens
document.addEventListener("DOMContentLoaded", showCards);