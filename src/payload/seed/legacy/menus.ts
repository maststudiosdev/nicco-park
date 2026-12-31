/**
 * Food menus from the old niccoparks.com /food/ page (Common Crawl copy of 16 May 2026).
 * Dishes and prices were typed from the menu-board pictures (uploaded Aug and Nov 2024);
 * prices include GST; Nicco Park to confirm they are current. Order and grouping follow
 * the old page: the three outlet menu boards, then its Indian, Chinese and Snacks tabs
 * (one entry per picture). The old page did not say which outlet serves those three.
 * STARTER CONTENT ONLY: the seed loads it into CMS → Food menus.
 */
export type MenuSeed = {
  title: string
  outlet?: string
  tab: 'outlets' | 'indian' | 'chinese' | 'snacks'
  board: string
  boardWidth: number
  boardHeight: number
  sections: { heading?: string; items: { name: string; price: number; diet: 'veg' | 'nonveg' | 'none' }[] }[]
}

export const menus: MenuSeed[] = [
  {
    "title": "Bowlers' Den",
    "outlet": "Nicco Super Bowl",
    "tab": "outlets",
    "board": "https://www.niccoparks.com/wp-content/uploads/2024/11/Bowlers-Den-Menu-Board-1.webp",
    "boardWidth": 1536,
    "boardHeight": 525,
    "sections": [
      {
        "items": [
          {
            "name": "Aloo Masala Chaat",
            "price": 130,
            "diet": "veg"
          },
          {
            "name": "Cheese Sandwich",
            "price": 160,
            "diet": "veg"
          },
          {
            "name": "Chilli Cheese Toast",
            "price": 200,
            "diet": "veg"
          },
          {
            "name": "Green Peas with Mushroom",
            "price": 280,
            "diet": "veg"
          },
          {
            "name": "Onion Pakora (6 pcs)",
            "price": 150,
            "diet": "veg"
          },
          {
            "name": "Paneer Pakora (5 pcs)",
            "price": 230,
            "diet": "veg"
          },
          {
            "name": "Veg Burger",
            "price": 140,
            "diet": "veg"
          },
          {
            "name": "Veg Manchurian",
            "price": 230,
            "diet": "veg"
          },
          {
            "name": "Veg Pizza",
            "price": 150,
            "diet": "veg"
          },
          {
            "name": "Veg Sandwich",
            "price": 150,
            "diet": "veg"
          },
          {
            "name": "Veg Bombay Grilled Sandwich",
            "price": 230,
            "diet": "veg"
          },
          {
            "name": "Veg Chowmein",
            "price": 250,
            "diet": "veg"
          },
          {
            "name": "French Fries",
            "price": 170,
            "diet": "veg"
          },
          {
            "name": "Dry Chilli Crispy Babycorn",
            "price": 300,
            "diet": "veg"
          }
        ]
      }
    ]
  },
  {
    "title": "Beach Café",
    "outlet": "Wet-O-Wild",
    "tab": "outlets",
    "board": "https://www.niccoparks.com/wp-content/uploads/2024/11/Beach-Cafe-Menu.webp",
    "boardWidth": 1536,
    "boardHeight": 614,
    "sections": [
      {
        "items": [
          {
            "name": "Chola Bhatura (2 pcs)",
            "price": 150,
            "diet": "none"
          },
          {
            "name": "Veg Pakora (6 pcs)",
            "price": 150,
            "diet": "none"
          },
          {
            "name": "Dahi Vada (2 pcs)",
            "price": 100,
            "diet": "none"
          },
          {
            "name": "Chilli Paneer",
            "price": 200,
            "diet": "none"
          },
          {
            "name": "Papri Chaat",
            "price": 100,
            "diet": "none"
          },
          {
            "name": "Masala Uttapam",
            "price": 150,
            "diet": "none"
          },
          {
            "name": "Idli (2 pcs)",
            "price": 90,
            "diet": "none"
          },
          {
            "name": "Masala Dosa",
            "price": 140,
            "diet": "none"
          },
          {
            "name": "Sada Dosa",
            "price": 130,
            "diet": "none"
          },
          {
            "name": "Vada (2 pcs)",
            "price": 100,
            "diet": "none"
          },
          {
            "name": "Sweet & Sour Veg",
            "price": 150,
            "diet": "none"
          },
          {
            "name": "Veg Manchurian",
            "price": 150,
            "diet": "none"
          },
          {
            "name": "Veg Hakka Chow",
            "price": 150,
            "diet": "none"
          },
          {
            "name": "Veg Fried Rice",
            "price": 170,
            "diet": "none"
          },
          {
            "name": "Tea",
            "price": 20,
            "diet": "none"
          },
          {
            "name": "Coffee",
            "price": 30,
            "diet": "none"
          },
          {
            "name": "Red Bull (250 ml)",
            "price": 125,
            "diet": "none"
          },
          {
            "name": "Pepsi Fountain (450 ml)",
            "price": 50,
            "diet": "none"
          },
          {
            "name": "Pepsi Can (300 ml)",
            "price": 60,
            "diet": "none"
          },
          {
            "name": "Bottled Water (1 litre)",
            "price": 50,
            "diet": "none"
          }
        ]
      }
    ]
  },
  {
    "title": "Burger Korner",
    "tab": "outlets",
    "board": "https://www.niccoparks.com/wp-content/uploads/2024/11/Burger-Corner-Menu-4x3-Feet.webp",
    "boardWidth": 1024,
    "boardHeight": 768,
    "sections": [
      {
        "heading": "Burgers, hot dogs and snacks",
        "items": [
          {
            "name": "Chicken Burger",
            "price": 130,
            "diet": "none"
          },
          {
            "name": "Jumbo Chicken Burger",
            "price": 220,
            "diet": "none"
          },
          {
            "name": "Vegetable Burger",
            "price": 120,
            "diet": "none"
          },
          {
            "name": "Jumbo Veg Burger",
            "price": 200,
            "diet": "none"
          },
          {
            "name": "Cheese Chicken Burger",
            "price": 150,
            "diet": "none"
          },
          {
            "name": "Cheese Veg Burger",
            "price": 140,
            "diet": "none"
          },
          {
            "name": "Chicken Hot Dog",
            "price": 130,
            "diet": "none"
          },
          {
            "name": "Cheese Chicken Hot Dog",
            "price": 150,
            "diet": "none"
          },
          {
            "name": "Chicken Cutlet (2 pcs)",
            "price": 180,
            "diet": "none"
          },
          {
            "name": "French Fries",
            "price": 150,
            "diet": "none"
          },
          {
            "name": "Popcorn",
            "price": 60,
            "diet": "none"
          },
          {
            "name": "Popcorn (jumbo packet)",
            "price": 100,
            "diet": "none"
          }
        ]
      },
      {
        "heading": "Combos",
        "items": [
          {
            "name": "Chicken Combo: Chicken Burger, French Fries, Pepsi 450 ml",
            "price": 250,
            "diet": "none"
          },
          {
            "name": "Jumbo Chicken Combo: Jumbo Chicken Burger, French Fries, Pepsi 450 ml",
            "price": 310,
            "diet": "none"
          },
          {
            "name": "Vegetable Combo: Vegetable Burger, French Fries, Pepsi 450 ml",
            "price": 210,
            "diet": "none"
          },
          {
            "name": "Jumbo Veg Combo: Jumbo Veg Burger, French Fries, Pepsi 450 ml",
            "price": 290,
            "diet": "none"
          }
        ]
      },
      {
        "heading": "Drinks",
        "items": [
          {
            "name": "Pepsi Fountain (450 ml)",
            "price": 50,
            "diet": "none"
          },
          {
            "name": "Pepsi Can (300 ml)",
            "price": 60,
            "diet": "none"
          },
          {
            "name": "Bottled Water (1 litre)",
            "price": 50,
            "diet": "none"
          },
          {
            "name": "Red Bull",
            "price": 125,
            "diet": "none"
          }
        ]
      }
    ]
  },
  {
    "title": "Salad, fish, egg and chicken",
    "tab": "indian",
    "board": "https://www.niccoparks.com/wp-content/uploads/2024/08/Indian-3.jpeg",
    "boardWidth": 768,
    "boardHeight": 340,
    "sections": [
      {
        "heading": "Salad",
        "items": [
          {
            "name": "Green Salad",
            "price": 75,
            "diet": "veg"
          }
        ]
      },
      {
        "heading": "Fish, egg and chicken",
        "items": [
          {
            "name": "Fish Masala (2 pcs)",
            "price": 200,
            "diet": "nonveg"
          },
          {
            "name": "Fish Fry with Mustard Sauce (2 pcs)",
            "price": 200,
            "diet": "nonveg"
          },
          {
            "name": "Chicken Kasha / Kadhai (3 pcs)",
            "price": 220,
            "diet": "nonveg"
          },
          {
            "name": "Egg Tadka",
            "price": 130,
            "diet": "nonveg"
          },
          {
            "name": "Chicken Tadka",
            "price": 150,
            "diet": "nonveg"
          },
          {
            "name": "Egg Curry (2 pcs)",
            "price": 100,
            "diet": "nonveg"
          }
        ]
      }
    ]
  },
  {
    "title": "Rolls, bread and thalis",
    "tab": "indian",
    "board": "https://www.niccoparks.com/wp-content/uploads/2024/08/Indian.jpeg",
    "boardWidth": 768,
    "boardHeight": 340,
    "sections": [
      {
        "heading": "Rolls",
        "items": [
          {
            "name": "Vegetable Roll",
            "price": 50,
            "diet": "veg"
          },
          {
            "name": "Egg Roll",
            "price": 50,
            "diet": "nonveg"
          },
          {
            "name": "Double Egg Roll",
            "price": 80,
            "diet": "nonveg"
          },
          {
            "name": "Chicken Roll",
            "price": 80,
            "diet": "nonveg"
          },
          {
            "name": "Single Egg Double Chicken Roll",
            "price": 100,
            "diet": "nonveg"
          },
          {
            "name": "Egg Chicken Roll",
            "price": 90,
            "diet": "nonveg"
          }
        ]
      },
      {
        "heading": "Thalis and bread",
        "items": [
          {
            "name": "Veg Thali",
            "price": 190,
            "diet": "veg"
          },
          {
            "name": "Egg Thali",
            "price": 190,
            "diet": "nonveg"
          },
          {
            "name": "Chicken Thali",
            "price": 220,
            "diet": "nonveg"
          },
          {
            "name": "Fish Thali",
            "price": 230,
            "diet": "nonveg"
          },
          {
            "name": "Tawa Roti",
            "price": 10,
            "diet": "none"
          }
        ]
      }
    ]
  },
  {
    "title": "Paneer, vegetables and dal",
    "tab": "indian",
    "board": "https://www.niccoparks.com/wp-content/uploads/2024/08/Indian2.jpeg",
    "boardWidth": 768,
    "boardHeight": 340,
    "sections": [
      {
        "items": [
          {
            "name": "Paneer Butter Masala",
            "price": 200,
            "diet": "veg"
          },
          {
            "name": "Paneer Kadhai / Matar",
            "price": 200,
            "diet": "veg"
          },
          {
            "name": "Paneer Tadka",
            "price": 150,
            "diet": "veg"
          },
          {
            "name": "Today's Vegetable (seasonal)",
            "price": 120,
            "diet": "veg"
          },
          {
            "name": "Chana Masala",
            "price": 120,
            "diet": "veg"
          },
          {
            "name": "Moong Dal",
            "price": 90,
            "diet": "veg"
          },
          {
            "name": "Steamed Rice",
            "price": 50,
            "diet": "veg"
          }
        ]
      }
    ]
  },
  {
    "title": "South Indian",
    "tab": "indian",
    "board": "https://www.niccoparks.com/wp-content/uploads/2024/08/South-indian.jpeg",
    "boardWidth": 768,
    "boardHeight": 293,
    "sections": [
      {
        "items": [
          {
            "name": "Idli (2 pcs)",
            "price": 90,
            "diet": "veg"
          },
          {
            "name": "Vada (2 pcs)",
            "price": 100,
            "diet": "veg"
          },
          {
            "name": "Sada Dosa",
            "price": 130,
            "diet": "veg"
          },
          {
            "name": "Masala Dosa",
            "price": 140,
            "diet": "veg"
          },
          {
            "name": "Uttapam (plain)",
            "price": 140,
            "diet": "veg"
          },
          {
            "name": "Masala Uttapam",
            "price": 150,
            "diet": "veg"
          },
          {
            "name": "South Indian Combo: Masala Dosa, Idli, Vada, Pepsi 300 ml",
            "price": 220,
            "diet": "veg"
          },
          {
            "name": "Tea",
            "price": 20,
            "diet": "none"
          },
          {
            "name": "Coffee",
            "price": 30,
            "diet": "none"
          }
        ]
      }
    ]
  },
  {
    "title": "Soup and starters",
    "tab": "chinese",
    "board": "https://www.niccoparks.com/wp-content/uploads/2024/08/chinese.jpeg",
    "boardWidth": 768,
    "boardHeight": 340,
    "sections": [
      {
        "items": [
          {
            "name": "Veg Soup (Clear / Sweet Corn)",
            "price": 90,
            "diet": "veg"
          },
          {
            "name": "Chicken Soup (Clear / Sweet Corn / Hot & Sour)",
            "price": 100,
            "diet": "nonveg"
          },
          {
            "name": "Chilli Paneer (dry)",
            "price": 200,
            "diet": "veg"
          },
          {
            "name": "Chicken Lollipop (5 pcs)",
            "price": 200,
            "diet": "nonveg"
          },
          {
            "name": "Chilli Chicken Dry (5 pcs)",
            "price": 220,
            "diet": "nonveg"
          }
        ]
      }
    ]
  },
  {
    "title": "Chowmein and combo meals",
    "tab": "chinese",
    "board": "https://www.niccoparks.com/wp-content/uploads/2024/08/Chinese2.jpeg",
    "boardWidth": 768,
    "boardHeight": 293,
    "sections": [
      {
        "heading": "Chowmein",
        "items": [
          {
            "name": "Veg Chowmein",
            "price": 150,
            "diet": "veg"
          },
          {
            "name": "Veg Gravy Chowmein",
            "price": 200,
            "diet": "veg"
          },
          {
            "name": "Egg Chowmein",
            "price": 170,
            "diet": "nonveg"
          },
          {
            "name": "Egg Chicken Chowmein",
            "price": 210,
            "diet": "nonveg"
          },
          {
            "name": "Chicken Chowmein",
            "price": 200,
            "diet": "nonveg"
          },
          {
            "name": "Chicken Gravy Chowmein",
            "price": 220,
            "diet": "nonveg"
          },
          {
            "name": "Egg Chicken Gravy Chowmein",
            "price": 230,
            "diet": "nonveg"
          }
        ]
      },
      {
        "heading": "Combo meals",
        "items": [
          {
            "name": "Veg Chinese Combo Meal",
            "price": 190,
            "diet": "veg"
          },
          {
            "name": "Chicken Chinese Combo Meal",
            "price": 220,
            "diet": "nonveg"
          }
        ]
      }
    ]
  },
  {
    "title": "Main course and fried rice",
    "tab": "chinese",
    "board": "https://www.niccoparks.com/wp-content/uploads/2024/08/Chinese3.jpeg",
    "boardWidth": 768,
    "boardHeight": 293,
    "sections": [
      {
        "items": [
          {
            "name": "Vegetables (Manchurian / Chilli / Hot Garlic / Sweet & Sour)",
            "price": 150,
            "diet": "veg"
          },
          {
            "name": "Chilli Paneer (gravy)",
            "price": 200,
            "diet": "veg"
          },
          {
            "name": "Chicken (Manchurian / Chilli / Hot Garlic / Sweet & Sour)",
            "price": 220,
            "diet": "nonveg"
          },
          {
            "name": "Veg Fried Rice",
            "price": 170,
            "diet": "veg"
          },
          {
            "name": "Egg Fried Rice",
            "price": 180,
            "diet": "nonveg"
          },
          {
            "name": "Chicken Fried Rice",
            "price": 200,
            "diet": "nonveg"
          },
          {
            "name": "Egg Chicken Fried Rice",
            "price": 210,
            "diet": "nonveg"
          }
        ]
      }
    ]
  },
  {
    "title": "Snacks",
    "tab": "snacks",
    "board": "https://www.niccoparks.com/wp-content/uploads/2024/08/Snacks.jpeg",
    "boardWidth": 768,
    "boardHeight": 340,
    "sections": [
      {
        "items": [
          {
            "name": "Samosa (2 pcs)",
            "price": 30,
            "diet": "veg"
          },
          {
            "name": "Dahi Vada (2 pcs)",
            "price": 100,
            "diet": "veg"
          },
          {
            "name": "Papri Chaat",
            "price": 100,
            "diet": "veg"
          },
          {
            "name": "Paneer Pakora (5 pcs)",
            "price": 150,
            "diet": "veg"
          },
          {
            "name": "Chola Bhatura (2 pcs)",
            "price": 150,
            "diet": "veg"
          },
          {
            "name": "Gulab Jamun (2 pcs)",
            "price": 50,
            "diet": "veg"
          },
          {
            "name": "Masala Omelette",
            "price": 50,
            "diet": "nonveg"
          },
          {
            "name": "Chicken Pakora (5 pcs)",
            "price": 140,
            "diet": "nonveg"
          }
        ]
      }
    ]
  }
]
