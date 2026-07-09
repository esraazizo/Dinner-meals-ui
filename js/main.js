var meals = [
  {
    image: "photo-1.jpg",
    rate: 4.7,
    review: 412,
    prepTime: 15,
    cookTime: 60,
    serve: 4,
    name: "Shrimp Scampi",
    description: "Garlicky shrimp in white wine butter sauce",
    difficulty: "Easy",
    nationality: "Seafood",
    isExtended: true,
    ingredients: [
      "400g large shrimp, peeled",
      "300g linguine pasta",
      "6 cloves garlic, minced",
      "1/2 cup white wine",
      "2 tablespoons olive oil",
      "4 tablespoons butter",
      " Fresh parsley, chopped",
      "Lemon juice and zest",
      "Red pepper flakes",
    ],
    instructions: [
      "Cook linguine according to package directions. Reserve 1 cup pasta water.",
      "Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute",
      "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.",
      "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.",
      "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.",
      "Garnish with parsley, lemon zest, and serve immediately.",
    ],
    nutrition: [
      { nOfCalories: 520 },
      { nOfProtein: 36 },
      { nOfCarbohydrates: 54 },
      { nOfFat: 18 },
      { nOfFiber: 3 },
      { nOfSodium: 620 },
    ],
    ChefTips: [
      "Don't overcook shrimp - they cook very quickly",
      "Use good quality white wine for best flavor",
      "Toss pasta in sauce for maximum flavor absorption",
      "Add extra lemon for bright, fresh taste",
    ],
  },
  {
    image: "photo-2.jpg",
    rate: 4.9,
    review: 512,
    prepTime: 90,
    cookTime: 12,
    serve: 2,
    name: "Margherita Pizza",
    description: "Classic Italian pizza with fresh mozzarella and basil",
    difficulty: "Intermediate",
    nationality: "Italian",
    isExtended: true,
    ingredients: [
      "300g pizza dough",
      "200g crushed tomatoes",
      "250g fresh mozzarella",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "2 cloves garlic, minced",
      "Salt and pepper to taste",
      "Parmesan cheese for topping",
    ],
    instructions: [
      "Let pizza dough come to room temperature and rest for 1 hour.",
      "Preheat oven to maximum temperature (usually 250°C/480°F).",
      "Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.",
      "Roll out dough on a floured surface to desired thickness.",
      "Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil.",
      "Bake for 10-12 minutes until crust is golden. Top with fresh basil and parmesan.",
    ],
    nutrition: [
      { nOfCalories: 580 },
      { nOfProtein: 24 },
      { nOfCarbohydrates: 68 },
      { nOfFat: 22 },
      { nOfFiber: 4 },
      { nOfSodium: 920 },
    ],
    ChefTips: [
      "Use a pizza stone for crispier crust",
      "Don't overload with toppings - less is more",
      "Add basil after baking to keep it fresh",
      "Let dough rest properly for best texture",
    ],
  },
  {
    image: "photo-3.jpg",
    rate: 4.6,
    review: 421,
    prepTime: 15,
    cookTime: 20,
    serve: 4,
    name: "Classic Beef Burger",
    description: "Juicy homemade burger with all the fixings",
    difficulty: "Easy",
    nationality: "American",
    isExtended: false,
    ingredients: [
      "500g ground beef (80/20)",
      "4 burger buns",
      "4 slices cheddar cheese",
      "Lettuce leaves",
      "Tomato slices",
      "Red onion, sliced",
      "Pickles",
      "Burger sauce or condiments",
    ],
    instructions: [
      "Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.",
      "Divide the ground beef into 4 equal portions and shape them into burger patties.",
      "Season patties generously with salt and pepper on both sides.",
      "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium",
      "Add cheese slices in the last minute of cooking and cover to melt.",
      "Toast burger buns lightly on the grill or in a pan.",
      "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce.",
    ],
    nutrition: [
      { nOfCalories: 650 },
      { nOfProtein: 38 },
      { nOfCarbohydrates: 42 },
      { nOfFat: 35 },
      { nOfFiber: 2 },
      { nOfSodium: 920 },
    ],
    ChefTips: [
      "Don't press down on burgers while cooking - keeps them juicy",
      "Make indent in center to prevent burger from puffing up",
      "Let patties rest for 2-3 minutes before serving",
      "Toast buns for better texture and flavor",
    ],
  },
  {
    image: "photo-4.jpg",
    rate: 4.8,
    review: 234,
    prepTime: 15,
    cookTime: 20,
    serve: 4,
    name: "Creamy Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    difficulty: "Easy",
    nationality: "Italian",
    isExtended: false,
    ingredients: [
      "400g spaghetti pasta",
      "200g pancetta or guanciale, diced",
      "4 large eggs",
      "100g Pecorino Romano cheese, grated",
      "50g Parmesan cheese, grated",
      "Freshly ground black pepper",
      "Salt for pasta water",
    ],
    instructions: [
      "Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.",
      "While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.",
      "In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.",
      "Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.",
      "Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce.",
      "Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara!",
    ],
    nutrition: [
      { nOfCalories: 520 },
      { nOfProtein: 28 },
      { nOfCarbohydrates: 62 },
      { nOfFat: 18 },
      { nOfFiber: 3 },
      { nOfSodium: 680 },
    ],
    ChefTips: [
      "Use room temperature eggs for a smoother sauce consistency",
      "Work quickly when mixing eggs with hot pasta to avoid scrambling",
      "Reserve extra pasta water - it's the secret to perfect creaminess",
      "Freshly grated cheese makes all the difference in flavor",
      "Never add cream - authentic carbonara is made with eggs only",
    ],
  },
  {
    image: "photo-7.jpg",
    rate: 4.7,
    review: 389,
    prepTime: 20,
    cookTime: 30,
    serve: 4,
    name: "Chicken Tikka Masala",
    description: "Rich and creamy Indian curry with tender chicken pieces",
    difficulty: "Intermediate",
    nationality: "Asian",
    isExtended: true,
    ingredients: [
      "600g chicken breast, cubed",
      "1 cup plain yogurt",
      "2 tablespoons tikka masala paste",
      "400ml coconut cream",
      "1 onion, diced",
      "4 cloves garlic, minced",
      "2 tablespoons ginger, grated",
      "400g canned tomatoes",
      "Fresh cilantro for garnish",
    ],
    instructions: [
      "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes",
      "Marinate chicken breast pieces in yogurt and a portion of tikka masala paste.",
      "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.",
      "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.",
      "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
      "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
      "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice.",
    ],
    nutrition: [
      { nOfCalories: 450 },
      { nOfProtein: 38 },
      { nOfCarbohydrates: 24 },
      { nOfFat: 22 },
      { nOfFiber: 4 },
      { nOfSodium: 760 },
    ],
    ChefTips: [
      "Marinate chicken overnight for deeper flavor",
      "Use full-fat coconut cream for richest sauce",
      "Adjust spice level by varying the tikka paste amount",
      "Serve with naan bread and basmati rice",
    ],
  },
  {
    image: "photo-17.jpg",
    rate: 4.8,
    review: 234,
    prepTime: 30,
    cookTime: 60,
    serve: 4,
    name: "Greek Moussaka",
    description: "Traditional layered eggplant casserole with lamb",
    difficulty: "Intermediate",
    nationality: "Mediterranean",
    isExtended: true,
    ingredients: [
      "3 large eggplants, sliced",
      "500g ground lamb",
      "400g canned tomatoes",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "500ml béchamel sauce",
      "100g parmesan cheese",
      "Cinnamon and oregano",
      "Olive oil",
    ],
    instructions: [
      "Slice eggplants, salt them, and let sit for 30 minutes. Rinse and pat dry.",
      "Slice eggplants, salt them to draw out moisture, then rinse and pat dry.",
      "Brush eggplant slices with olive oil, grill or bake until softened.",
      "Cook ground lamb with onion and garlic. Add tomatoes, cinnamon, oregano. Simmer 20 minutes.",
      "Preheat oven to 180°C (350°F).",
      "Layer in baking dish: eggplant, meat sauce, eggplant, meat sauce. Top with béchamel and parmesan.",
      "Bake for 45 minutes until golden. Let rest 15 minutes before serving.",
    ],
    nutrition: [
      { nOfCalories: 580 },
      { nOfProtein: 36 },
      { nOfCarbohydrates: 32 },
      { nOfFat: 32 },
      { nOfFiber: 8 },
      { nOfSodium: 820 },
    ],
    ChefTips: [
      "Salt eggplant to remove bitterness",
      "Don't skip the resting time - it helps set the layers",
      "Use ground beef if lamb is unavailable",
      "Make ahead and reheat for easier serving",
    ],
  },
  {
    image: "photo-12.jpg",
    rate: 4.8,
    review: 445,
    prepTime: 20,
    cookTime: 15,
    serve: 2,
    name: "Pad Thai",
    description: "Popular Thai stir-fried noodles with shrimp and peanuts",
    difficulty: "Intermediate",
    nationality: "Asian",
    isExtended: false,
    ingredients: [
      "200g rice noodles",
      "200g shrimp, peeled",
      "2 eggs",
      "3 tablespoons tamarind paste",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Bean sprouts",
      "Crushed peanuts",
      "Lime wedges and cilantro",
    ],
    instructions: [
      "Soak rice noodles in warm water for 30 minutes. Drain and set aside.",
      "Soak rice noodles in warm water for 30 minutes until softened, then drain.",
      "Mix tamarind paste, fish sauce, and palm sugar to make the sauce.",
      "Heat wok over high heat. Scramble eggs and set aside.",
      "Cook shrimp until pink. Add noodles and sauce, toss for 2-3 minutes.",
      "Add scrambled eggs and bean sprouts. Toss everything together.",
      "Serve topped with crushed peanuts, lime wedges, and cilantro.",
    ],
    nutrition: [
      { nOfCalories: 540 },
      { nOfProtein: 32 },
      { nOfCarbohydrates: 62 },
      { nOfFat: 16 },
      { nOfFiber: 4 },
      { nOfSodium: 1120 },
    ],
    ChefTips: [
      "Don't oversoak noodles or they'll be mushy",
      "Cook on high heat for authentic wok flavor",
      "Balance sweet, sour, and salty flavors",
      "Prepare all ingredients before starting to cook",
    ],
  },
  {
    image: "photo-5.jpg",
    rate: 4.5,
    review: 156,
    prepTime: 20,
    cookTime: 35,
    serve: 2,
    name: "Mediterranean Quinoa Bowl",
    description: "Healthy bowl with quinoa, vegetables, and tahini dressing",
    difficulty: "Easy",
    nationality: "Mediterranean",
    isExtended: true,
    ingredients: [
      "1 cup quinoa",
      "Cherry tomatoes, halved",
      "Cucumber, diced",
      "Red onion, sliced",
      "Kalamata olives",
      "Feta cheese, crumbled",
      "Fresh parsley",
      "Tahini dressing",
    ],
    instructions: [
      "Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes",
      "While quinoa cooks, prepare all vegetables and set aside",
      "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth",
      "Fluff cooked quinoa with a fork and let cool slightly.",
      "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives.",
      "Sprinkle with feta cheese and fresh parsley. Drizzle with tahini dressing.",
    ],
    nutrition: [
      { nOfCalories: 480 },
      { nOfProtein: 18 },
      { nOfCarbohydrates: 58 },
      { nOfFat: 20 },
      { nOfFiber: 10 },
      { nOfSodium: 540 },
    ],
    ChefTips: [
      "Rinse quinoa well to remove bitter coating",
      "Let quinoa cool before adding fresh ingredients",
      "Make extra tahini dressing - it keeps well in the fridge",
      "Add grilled chicken or chickpeas for extra protein",
    ],
  },
  {
    image: "photo-6.jpg",
    rate: 4.7,
    review: 367,
    prepTime: 15,
    cookTime: 20,
    serve: 2,
    name: "Teriyaki Chicken Bowl",
    description: "Sweet and savory chicken over rice with vegetables",
    difficulty: "Easy",
    nationality: "Asian",
    isExtended: false,
    ingredients: [
      "400g chicken thighs, sliced",
      "1/2 cup teriyaki sauce",
      "2 cups cooked rice",
      "1 broccoli head, florets",
      "1 carrot, julienned",
      "Sesame seeds",
      "Green onions, sliced",
      "1 tablespoon sesame oil",
    ],
    instructions: [
      "Heat sesame oil in a pan. Cook chicken until browned on all sides.",
      "Add teriyaki sauce to chicken, simmer for 5 minutes until sauce thickens.",
      "Meanwhile, steam broccoli and carrots until tender-crisp.",
      "Divide rice between bowls.",
      "Top with teriyaki chicken and steamed vegetables.",
      "Garnish with sesame seeds and green onions. Serve hot.",
    ],
    nutrition: [
      { nOfCalories: 540 },
      { nOfProtein: 42 },
      { nOfCarbohydrates: 58 },
      { nOfFat: 14 },
      { nOfFiber: 4 },
      { nOfSodium: 1240 },
    ],
    ChefTips: [
      "Use chicken thighs for juicier meat",
      "Make homemade teriyaki sauce for better flavor control",
      "Add edamame for extra protein",
      "Meal prep by cooking rice and chicken ahead",
    ],
  },
  {
    image: "photo-16.jpg",
    rate: 4.9,
    review: 478,
    prepTime: 30,
    cookTime: 90,
    serve: 4,
    name: "Lasagna Bolognese",
    description: "Layered Italian pasta with rich meat sauce and béchamel",
    difficulty: "Intermediate",
    nationality: "Italian",
    isExtended: true,
    ingredients: [
      "12 lasagna sheets",
      "500g ground beef",
      "400g canned tomatoes",
      "1 onion, diced",
      "2 carrots, diced",
      "500ml béchamel sauce",
      "200g mozzarella, grated",
      "100g parmesan cheese",
      "Fresh basil",
    ],
    instructions: [
      "Cook ground beef with onion and carrots until browned. Add tomatoes and simmer for 30 minutes.",
      "Cook lasagna sheets according to package directions. Drain and set aside.",
      "Preheat oven to 180°C (350°F).",
      "In a baking dish, layer: meat sauce, lasagna sheets, béchamel sauce. Repeat 3-4 times.",
      "Top final layer with béchamel, mozzarella, and parmesan cheese.",
      "Bake for 45 minutes until golden and bubbly. Let rest 10 minutes before serving.",
    ],
    nutrition: [
      { nOfCalories: 680 },
      { nOfProtein: 42 },
      { nOfCarbohydrates: 58 },
      { nOfFat: 28 },
      { nOfFiber: 6 },
      { nOfSodium: 900 },
    ],
    ChefTips: [
      "Make bolognese sauce a day ahead for better flavor",
      "Don't skip the resting time after baking",
      "Use fresh pasta sheets for best texture",
      "Freeze leftovers in individual portions",
    ],
  },
  {
    image: "photo-13.jpg",
    rate: 4.7,
    review: 312,
    prepTime: 15,
    cookTime: 25,
    serve: 4,
    name: "Thai Green Curry",
    description: "Vibrant and aromatic curry with vegetables and coconut milk",
    difficulty: "Intermediate",
    nationality: "Asian",
    isExtended: false,
    ingredients: [
      "2 tablespoons green curry paste",
      "400ml coconut milk",
      "300g chicken breast, sliced",
      "1 red bell pepper, sliced",
      "100g green beans",
      "1 eggplant, cubed",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Fresh Thai basil leaves",
    ],
    instructions: [
      "Heat a tablespoon of oil in a large pan over medium heat and fry the green curry paste for 1-2 minutes until fragrant.",
      "Gradually pour in half of the coconut milk, stirring constantly until a layer of oil begins to separate on top.",
      "Add the sliced chicken breast to the pan and cook for 3-4 minutes until the outside turns opaque.",
      "Pour in the remaining coconut milk along with the cubed eggplant, green beans, and sliced red bell pepper.",
      "Stir in the fish sauce and palm sugar, then simmer gently for 10-12 minutes until the chicken is cooked through and vegetables are tender.",
      "Turn off the heat, stir in the fresh Thai basil leaves, and serve hot with steamed jasmine rice.",
    ],
    nutrition: [
      { nOfCalories: 430 },
      { nOfProtein: 26 },
      { nOfCarbohydrates: 12 },
      { nOfFat: 32 },
      { nOfFiber: 4 },
      { nOfSodium: 810 },
    ],
    ChefTips: [
      "Searing the curry paste in hot oil first releases the fat-soluble aromatics, giving your curry an authentic, deeper flavor layer.",
      "If you cannot find authentic Thai basil, substitute with fresh Italian sweet basil combined with a few fresh mint leaves.",
    ],
  },
  {
    image: "photo-11.jpg",
    rate: 4.7,
    review: 267,
    prepTime: 15,
    cookTime: 60,
    serve: 4,
    name: "French Onion Soup",
    description: "Rich beef broth with caramelized onions and melted cheese",
    difficulty: "Intermediate",
    nationality: "Mediterranean",
    isExtended: true,
    ingredients: [
      "4 large onions, thinly sliced",
      "4 tablespoons butter",
      "1 liter beef broth",
      "1/2 cup white wine",
      "2 bay leaves",
      "Fresh thyme",
      "Baguette slices",
      "200g Gruyère cheese, grated",
    ],
    instructions: [
      "Melt butter in a large pot over medium-low heat. Add sliced onions and cook slowly for 45 minutes until deep golden brown and caramelized.",
      "Pour in the white wine to deglaze the pot, scraping up all the flavorful browned bits from the bottom.",
      "Add the beef broth, bay leaves, and fresh thyme sprigs. Bring to a simmer, then lower heat and cook gently for 20 minutes.",
      "Discard the bay leaves and thyme. Season the rich broth with salt and freshly ground black pepper to taste.",
      "Toast baguette slices in the oven until crisp. Ladle hot soup into oven-safe bowls, top each with a baguette slice, and cover generously with grated Gruyère cheese.",
      "Place the bowls under the oven broiler for 3-4 minutes until the cheese is melted, bubbling, and golden brown.",
    ],
    nutrition: [
      { nOfCalories: 380 },
      { nOfProtein: 16 },
      { nOfCarbohydrates: 24 },
      { nOfFat: 22 },
      { nOfFiber: 3 },
      { nOfSodium: 890 },
    ],
    ChefTips: [
      "Caramelize the onions slowly on low heat for at least 45 minutes to unlock their deep, sweet flavor profile without burning them",
    ],
  },
  {
    image: "photo-18.jpg",
    rate: 4.5,
    review: 324,
    prepTime: 15,
    cookTime: 15,
    serve: 4,
    name: "Chicken Stir-Fry",
    description: "Quick and healthy stir-fry with colorful vegetables",
    difficulty: "Easy",
    nationality: "Asian",
    isExtended: false,
    ingredients: [
      "500g chicken breast, sliced",
      "2 bell peppers, sliced",
      "1 broccoli head, florets",
      "2 carrots, julienned",
      "3 tablespoons soy sauce",
      "2 tablespoons oyster sauce",
      "1 tablespoon sesame oil",
      "2 cloves garlic, minced",
      "Fresh ginger, grated",
    ],
    instructions: [
      "Mix the soy sauce and oyster sauce together in a small bowl to create the base stir-fry sauce and set it aside.",
      "Heat sesame oil in a large skillet or wok over high heat. Add minced garlic and grated ginger, stirring rapidly for 30 seconds until fragrant.",
      "Add the sliced chicken breast to the pan and stir-fry for 5-6 minutes until the pieces are cooked through and golden brown.",
      "Remove chicken from the pan and toss in the sliced bell peppers, broccoli florets, and julienned carrots. Stir-fry for 4 minutes until tender-crisp.",
      "Return the cooked chicken back to the skillet and pour the prepared stir-fry sauce over everything.",
      "Toss all components together continuously over high heat for 1-2 minutes until the sauce bubbles, thickens slightly, and coats the chicken and vegetables evenly.",
    ],
    nutrition: [
      { nOfCalories: 390 },
      { nOfProtein: 34 },
      { nOfCarbohydrates: 18 },
      { nOfFat: 12 },
      { nOfFiber: 4 },
      { nOfSodium: 820 },
    ],
    ChefTips: [
      "Cut all vegetables into uniform sizes so they cook evenly at the same rapid pace in your hot pan",
    ],
  },
  {
    image: "photo-8.jpg",
    rate: 4.9,
    review: 187,
    prepTime: 10,
    cookTime: 15,
    serve: 2,
    name: "Honey Garlic Salmon",
    description: "Pan-seared salmon with a sweet and savory glaze",
    difficulty: "Easy",
    nationality: "Seafood",
    isExtended: false,
    ingredients: [
      "2 salmon fillets (6oz each)",
      "3 tablespoons honey",
      "2 tablespoons soy sauce",
      "4 cloves garlic, minced",
      "1 tablespoon olive oil",
      "1 teaspoon fresh ginger, grated",
      "Sesame seeds for garnish",
      "Green onions, sliced",
    ],
    instructions: [
      "In a small bowl, whisk together the honey, soy sauce, minced garlic, and grated ginger until smooth to prepare the glaze.",
      "Pat the salmon fillets dry with a paper towel and season both sides lightly with salt and pepper.",
      "Heat olive oil in a large skillet or non-stick pan over medium-high heat.",
      "Add the salmon fillets skin-side down (if they have skin) and sear for 4-5 minutes until the base turns golden and crisp.",
      "Flip the fillets over and carefully pour the honey garlic glaze mixture directly into the pan around the salmon.",
      "Spoon the bubbling glaze continuously over the top of the salmon for another 3-4 minutes until the sauce thickens and the fish flakes easily.",
    ],
    nutrition: [
      { nOfCalories: 460 },
      { nOfProtein: 34 },
      { nOfCarbohydrates: 22 },
      { nOfFat: 18 },
      { nOfFiber: 1 },
      { nOfSodium: 640 },
    ],
    ChefTips: [
      "Avoid moving the salmon around after placing it in the pan to ensure a perfect, uninterrupted golden crust on the sear.",
      "If your honey glaze thickens up too fast or turns sticky before the fish is cooked, add a small splash of water to loosen the sauce.",
    ],
  },
  {
    image: "photo-14.jpg",
    rate: 4.5,
    review: 189,
    prepTime: 10,
    cookTime: 5,
    serve: 2,
    name: "Caprese Sandwich",
    description: "Fresh Italian sandwich with mozzarella, tomato, and basil",
    difficulty: "Easy",
    nationality: "Italian",
    isExtended: false,
    ingredients: [
      "1 ciabatta bread",
      "200g fresh mozzarella, sliced",
      "2 large tomatoes, sliced",
      "Fresh basil leaves",
      "3 tablespoons pesto",
      "2 tablespoons balsamic glaze",
      "Olive oil",
      "Salt and pepper",
    ],
    instructions: [
      "Slice the ciabatta bread in half horizontally to open it up for the filling.",
      "Spread the pesto sauce evenly across the cut side of the bottom piece of bread.",
      "Layer the fresh mozzarella slices and tomato slices alternately over the pesto layer.",
      "Arrange the fresh basil leaves on top of the tomatoes, then drizzle with olive oil and balsamic glaze.",
      "Season the layers lightly with salt and pepper to taste.",
      "Close the sandwich with the top half of the ciabatta bread, slice it down the middle into two portions, and serve fresh or lightly toasted.",
    ],
    nutrition: [
      { nOfCalories: 480 },
      { nOfProtein: 18 },
      { nOfCarbohydrates: 46 },
      { nOfFat: 24 },
      { nOfFiber: 3 },
      { nOfSodium: 710 },
    ],
    ChefTips: [
      "To prevent your bread from getting soggy, pat the fresh mozzarella and tomato slices dry with a paper towel before assembling the sandwich.",
      "If you prefer a warm sandwich, press it in a panini press or wrap it in foil and bake it for 5 minutes until the mozzarella turns soft and melted.",
    ],
  },
];

// declaration and assign elements

var mealImg = document.getElementById("mealImg");
var mealRate = document.getElementById("rate");
var mealReviewers = document.getElementById("reviewers");
var mealName = document.getElementById("mealName");
var prep = document.getElementById("prep");
var cook = document.getElementById("cook");
var serve = document.getElementById("serve");
var level = document.getElementById("level");
var nationality = document.getElementById("nationality");
var descript = document.getElementById("descript");
var ingred = document.getElementById("ingredients-panel");
var instructions = document.getElementById("instructions-panel");
var nutrition = document.getElementById("nutrition-panel");
var tips = document.getElementById("tips-panel");
var alert= document.getElementById("alert")
var currentIndex, newIndex;

changeAll();
function changeAll() {
  changeIndex();
  changeImage();
  changeName();
  changeRate();
  changeReviewers();
  changePrepTime();
  changeCookTime();
  changeServe();
  changeDifficulty();
  changeNationality();
  changeDescription();
  changeIngredients();
  changeInstructions();
  changeNutrition();
  changeTips();
  changeAlert();
}
function changeIndex() {
  do {
    currentIndex = Math.floor(Math.random() * meals.length);
  } while (newIndex === currentIndex);
  newIndex = currentIndex;
}
function changeImage() {
  mealImg.setAttribute("src", `./assets/${meals[newIndex].image}`);
}
function changeRate() {
  mealRate.innerHTML = meals[newIndex].rate;
}
function changeReviewers() {
  mealReviewers.innerHTML = `(${meals[newIndex].review} reviews)`;
}
function changePrepTime() {
  prep.innerHTML = `${meals[newIndex].prepTime} min`;
}
function changeCookTime() {
  cook.innerHTML = `${meals[newIndex].cookTime} min`;
}
function changeServe() {
  serve.innerHTML = `${meals[newIndex].serve} people`;
}
function changeDifficulty() {
  level.innerHTML = meals[newIndex].difficulty;
}
function changeNationality() {
  nationality.innerHTML = meals[newIndex].nationality;
}
function changeName() {
  mealName.innerHTML = meals[newIndex].name;
}
function changeDescription() {
  descript.innerHTML = meals[newIndex].description;
}
function changeIngredients() {
  var listItems = "";
  for (var i = 0; i < meals[newIndex].ingredients.length; i++) {
    listItems += `
      <div class="pb-4 d-flex align-items-center gap-2">
        <div class="circle orange-bg-color rounded-circle d-flex align-items-center justify-content-center flex-shrink-0" style="width: 24px; height: 24px; padding: 0;">
          <span class="small fw-bold text-white" style="font-size: 0.75rem;">${i + 1}</span>
        </div>
        <p class="fw-normal fs-6 text-gray m-0">${meals[newIndex].ingredients[i]}</p>
      </div>
    `;
  }
  ingred.innerHTML = `
    <div class="bg-pink p-3 rounded-4">
      <div class="scroll">
        ${listItems}
      </div>
    </div>
  `;
}
function changeInstructions() {
  var listItems = "";
  for (var i = 0; i < meals[newIndex].instructions.length; i++) {
    listItems += `
     <div class="pb-4 pt-2 d-flex gap-2 align-items-center">
        <div class="orange-bg-color rounded-3 d-flex align-items-center justify-content-center px-3 py-2">
        <span class="fs-6 fw-bold text-white">${i + 1}</span>
    </div>
    <p class="fw-normal fs-6 text-gray m-0">
     ${meals[newIndex].instructions[i]}</p>
    </div>
    `;
  }
  instructions.innerHTML = `
    <div>
      <div class="scroll">
        ${listItems}
      </div>
    </div>
  `;
}
function changeNutrition() {
  var nutData = meals[newIndex].nutrition;
  nutrition.innerHTML = `
    <div class="container py-3 scroll">
        <div class="row row-cols-1 row-cols-md-2 g-3">
            <div class="col">
                <div class="d-flex align-items-center justify-content-between p-3 rounded-3 bg-gray shadow-sm">
                    <div class="d-flex align-items-center gap-3">
                        <div class="p-2 rounded-3 bg-pink text-warning d-flex align-items-center justify-content-center" style="width: 40px; height: 40px;">
                            <i class="fa-solid fa-fire"></i>
                        </div>
                        <span class="text-secondary fw-medium">Calories</span>
                    </div>
                    <strong class="text-dark fs-5">${nutData[0].nOfCalories} kcal</strong>
                </div>
            </div>
            <div class="col">
                <div class="d-flex align-items-center justify-content-between p-3 rounded-3 bg-gray shadow-sm">
                    <div class="d-flex align-items-center gap-3">
                        <div class="p-2 rounded-3 bg-primary-subtle text-primary d-flex align-items-center justify-content-center" style="width: 40px; height: 40px;">
                            <i class="fa-solid fa-dumbbell"></i>
                        </div>
                        <span class="text-secondary fw-medium">Protein</span>
                    </div>
                    <strong class="text-dark fs-5">${nutData[1].nOfProtein} g</strong>
                </div>
            </div>
            <div class="col">
                <div class="d-flex align-items-center justify-content-between p-3 rounded-3 bg-gray shadow-sm">
                    <div class="d-flex align-items-center gap-3">
                        <div class="p-2 rounded-3 bg-danger-subtle text-danger d-flex align-items-center justify-content-center" style="width: 40px; height: 40px;">
                            <i class="fa-solid fa-wheat-awn"></i>
                        </div>
                        <span class="text-secondary fw-medium">Carbohydrates</span>
                    </div>
                    <strong class="text-dark fs-5">${nutData[2].nOfCarbohydrates} g</strong>
                </div>
            </div>
            <div class="col">
                <div class="d-flex align-items-center justify-content-between p-3 rounded-3 bg-gray shadow-sm">
                    <div class="d-flex align-items-center gap-3">
                        <div class="p-2 rounded-3 bg-danger-subtle text-danger d-flex align-items-center justify-content-center" style="width: 40px; height: 40px;">
                            <i class="fa-solid fa-droplet"></i>
                        </div>
                        <span class="text-secondary fw-medium">Fat</span>
                    </div>
                    <strong class="text-dark fs-5">${nutData[3].nOfFat} g</strong>
                </div>
            </div>
            <div class="col">
                <div class="d-flex align-items-center justify-content-between p-3 rounded-3 bg-gray shadow-sm">
                    <div class="d-flex align-items-center gap-3">
                        <div class="p-2 rounded-3 bg-success-subtle text-success d-flex align-items-center justify-content-center" style="width: 40px; height: 40px;">
                            <i class="fa-solid fa-seedling"></i>
                        </div>
                        <span class="text-secondary fw-medium">Fiber</span>
                    </div>
                    <strong class="text-dark fs-5">${nutData[4].nOfFiber} g</strong>
                </div>
            </div>
            <div class="col">
                <div class="d-flex align-items-center justify-content-between p-3 rounded-3 bg-gray shadow-sm">
                    <div class="d-flex align-items-center gap-3">
                        <div class="p-2 rounded-3 bg-info-subtle text-info d-flex align-items-center justify-content-center" style="width: 40px; height: 40px;">
                            <i class="fa-solid fa-cube"></i>
                        </div>
                        <span class="text-secondary fw-medium">Sodium</span>
                    </div>
                    <strong class="text-dark fs-5 fw-bold">${nutData[5].nOfSodium} mg</strong>
                </div>
            </div>
        </div>
    </div>`;
}
function changeTips() {
  var listItems = "";
  for (var i = 0; i < meals[newIndex].ChefTips.length; i++) {
    listItems += `
    <div class="d-flex align-items-center gap-3 p-3 tip-card bg-pink border-start border-4 border-warning rounded-3">
      <div class="tip-icon-wrapper orange-icon-color d-flex align-items-center justify-content-center">
        <i class="fa-solid fa-circle-check fs-5"></i>
      </div>
      <p class="text-secondary fw-medium m-0">${meals[newIndex].ChefTips[i]}</p>
    </div>
    `;
  }
  tips.innerHTML = `
    <div class="scroll">
      <div class="d-flex flex-column gap-3 py-3">
        ${listItems}
      </div>
    </div>
  `;
}
function changeAlert() {
  if (meals[newIndex].isExtended) {
    alert.innerHTML = `
      <div class="d-flex align-items-start gap-1 p-2 rounded-3 bg-dark-pink mt-1 mb-1 border-start border-4 border-danger">
        <div class="text-danger pt-0.5">
          <i class="fa-solid fa-triangle-exclamation small"></i>
        </div>
        <div>
          <p class="red-color fw-bold m-0 small">Extended Preparation Time</p>
          <p class="red-color-light m-0 small">
            This recipe requires more than 45 minutes to prepare. Plan accordingly!
          </p>
        </div>
      </div>
    `;
  }
  else {
    alert.innerHTML = "";
  }
}

