

import { Category } from "@/types/category"

export const categories: Category[] = [
  {
    name: "Cars and Vehicles",
    slug: "cars-and-vehicles",
    cateIcon: "/cateIcon/car-vehicles.png",
    subcategories: [
      {
        name: "Cars for Sale",
        slug: "cars-for-sale",
        subcate: "/subcate/cars-for-sale.png",

        brands: [
          {
            name: "MG",
            slug: "mg",
            image: "/brands/mg.png",
          },
          {
            name: "Leapmotor",
            slug: "leapmotor",
            image: "/brands/leapmotor.png",
          },
          {
            name: "Toyota",
            slug: "toyota",
            image: "/brands/toyota.png",
          },
          {
            name: "Lexus",
            slug: "lexus",
            image: "/brands/lexus.png",
          },
          {
            name: "Kia",
            slug: "Kia",
            image: "/brands/kia.png",
          },
          {
            name: "Ford",
            slug: "ford",
            image: "/brands/ford.png",
          },
          {
            name: "Land Rover",
            slug: "land-rover",
            image: "/brands/land-rover.png",
          },
          {
            name: "Mercedes-Benz",
            slug: "mercedesbenz",
            image: "/brands/mercedesbenz.png",
          },
          {
            name: "Audi",
            slug: "audi",
            image: "/brands/audi.png",
          },
          {
            name: "BMW",
            slug: "bmw",
            image: "/brands/bmw.png",
          },
          {
            name: "BYD",
            slug: "byd",
            image: "/brands/byd.png",
          },
          {
            name: "Chevrolet",
            slug: "chevrolet",
            image: "/brands/chevrolet.png",
          },
          {
            name: "GAC",
            slug: "gac",
            image: "/brands/gac.png",
          },
          {
            name: "Honda",
            slug: "honda",
            image: "/brands/honda.png",
          },
          {
            name: "Hyundai",
            slug: "hyundai",
            image: "/brands/hyundai.png",
          },
          {
            name: "Mazda",
            slug: "mazda",
            image: "/brands/mazda.png",
          },
        ],

        Types: [
          {
            name: "Sedan",
            slug: "sedan",
            image: "/cartypes/sedan.png",
          },
          {
            name: "Hatchback",
            slug: "hatchback",
            image: "/cartypes/hatchback.png",
          },
          {
            name: "Pickup",
            slug: "pickup",
            image: "/cartypes/pickup.png",
          },
          {
            name: "SUV",
            slug: "suv",
            image: "/cartypes/suv.png",
          },
          {
            name: "Convertible",
            slug: "convertible",
            image: "/cartypes/convertible.png",
          },
          {
            name: "MVP(Minivan)",
            slug: "mpv-minivan",
            image: "/cartypes/mpv-minivan.png",
          },
          {
            name: "Sports",
            slug: "sports",
            image: "/cartypes/sports.png",
          },
          {
            name: "Station Wagon",
            slug: "station-wagon",
            image: "/cartypes/station-wagon.png",
          },
          {
            name: "Other",
            slug: "other-type",
            image: "/cartypes/other-type.png",
          },
        ],
        Model: [
          {
            name: "5 EV",
            slug: "5-ev",
          },
          {
            name: "6",
            slug: "6",

          },
          {
            name: "7",
            slug: "7",

          },
          {
            name: "GS",
            slug: "gs",

          },
          {
            name: "GT",
            slug: "gt",

          },
          {
            name: "HS",
            slug: "hs",

          },
          {
            name: "RX5",
            slug: "rx5",

          },
          {
            name: "RX8",
            slug: "rx8",

          },
          {
            name: "T60",
            slug: "t60",

          },
          {
            name: "ZS",
            slug: "zs",

          },
          {
            name: "Other",
            slug: "other",

          },
        ],
      },
      {
        name: "Bicycles",
        slug: "bicycles",
        subcate: "/subcate/bicycles.png"
      },
      {
        name: "Motorcycles For Sale",
        slug: "motorcycles-for-sale",
        subcate: "/subcate/motorcycles-for-sale.png",
        brands: [
          //30
          {
            name: "MG",
            slug: "mg",
            image: "/brands/mg.png",
          },
          {
            name: "Lexus",
            slug: "lexus",
            image: "/brands/lexus.png",
          },
          {
            name: "BMW",
            slug: "bmw",
            image: "/brands/bmw.png",
          },
          {
            name: "Ford",
            slug: "ford",
            image: "/brands/ford.png",
          },
        ],
      },
      {
        name: "Vehicles For Rent",
        slug: "vehicles-for-rent",
        subcate: "/subcate/vehicles-for-rent.png",
        Types: [
          //20
          {
            name: "MG",
            slug: "mg",
            image: "/brands/mg.png",
          },
          {
            name: "Lexus",
            slug: "lexus",
            image: "/brands/lexus.png",
          },
          {
            name: "BMW",
            slug: "bmw",
            image: "/brands/bmw.png",
          },
          {
            name: "Ford",
            slug: "ford",
            image: "/brands/ford.png",
          },
        ],
      },
      {
        name: "Maintenance & Repair",
        slug: "maintenance-repair",
        subcate: "/subcate/maintenance-repair.png"
      },
      {
        name: "Lorries, Vans & Tractors",
        slug: "lorries-vans-and-tractors",
        subcate: "/subcate/lorries-vans-and-tractors.png",

        Types: [
          //8
          {
            name: "MG",
            slug: "mg",
            image: "/brands/mg.png",
          },
          {
            name: "Lexus",
            slug: "lexus",
            image: "/brands/lexus.png",
          },
          {
            name: "BMW",
            slug: "bmw",
            image: "/brands/bmw.png",
          },
          {
            name: "Ford",
            slug: "ford",
            image: "/brands/ford.png",
          },
        ],
      },
      {
        name: "Financing & Insurance",
        slug: "financing-insurance",
        subcate: "/subcate/financing-insurance.png"
      },
      {
        name: "Tuk Tuk & Remork",
        slug: "tuk-tuk-and-remork",
        subcate: "/subcate/tuk-tuk-and-remork.png"
      },
      {
        name: "Parts & Accessories",
        slug: "parts-accessories",
        subcate: "/subcate/parts-accessories.png"
      },
      {
        name: "Others",
        slug: "others-vihicles",
        subcate: "/subcate/others-vihicles.png"
      },
    ],
  },
  {
    name: "Phones & Tablets",
    slug: "phones-tablets",
    cateIcon: "/cateIcon/phones-tablets.png",
    subcategories: [
      {
        name: "Phones", slug: "phones", subcate: "/subcate/phones.png",
        brands: [
          //32
          {
            name: "MG",
            slug: "mg",
            image: "/brands/mg.png",
          },
          {
            name: "Lexus",
            slug: "lexus",
            image: "/brands/lexus.png",
          },
          {
            name: "BMW",
            slug: "bmw",
            image: "/brands/bmw.png",
          },
          {
            name: "Ford",
            slug: "ford",
            image: "/brands/ford.png",
          },
        ],
      },
      {
        name: "Tablets", slug: "tablets", subcate: "/subcate/tablets.png",
        brands: [
          //11
          {
            name: "MG",
            slug: "mg",
            image: "/brands/mg.png",
          },
          {
            name: "Lexus",
            slug: "lexus",
            image: "/brands/lexus.png",
          },
          {
            name: "BMW",
            slug: "bmw",
            image: "/brands/bmw.png",
          },
          {
            name: "Ford",
            slug: "ford",
            image: "/brands/ford.png",
          },
        ],
      },
      {
        name: "Smart Watches", slug: "smart-watches", subcate: "/subcate/smart-watches.png",
        brands: [
          //15
          {
            name: "MG",
            slug: "mg",
            image: "/brands/mg.png",
          },
          {
            name: "Lexus",
            slug: "lexus",
            image: "/brands/lexus.png",
          },
          {
            name: "BMW",
            slug: "bmw",
            image: "/brands/bmw.png",
          },
          {
            name: "Ford",
            slug: "ford",
            image: "/brands/ford.png",
          },
        ],
      },
      {
        name: "Phone Accessories", slug: "phone-accessories", subcate: "/subcate/phone-accessories.png",
        Types: [
          //10
          {
            name: "MG",
            slug: "mg",
            image: "/brands/mg.png",
          },
          {
            name: "Lexus",
            slug: "lexus",
            image: "/brands/lexus.png",
          },
          {
            name: "BMW",
            slug: "bmw",
            image: "/brands/bmw.png",
          },
          {
            name: "Ford",
            slug: "ford",
            image: "/brands/ford.png",
          },
        ],
      },
      {
        name: "Phone Numbers", slug: "phone-numbers", subcate: "/subcate/phone-numbers.png",
        Types: [
          //10
          {
            name: "Cellcard",
            slug: "cellcard",
            image: "/phone-number/cellcard.png",
          },
          {
            name: "Metfone",
            slug: "metfone",
            image: "/phone-number/metfone.png",
          },
          {
            name: "Smart",
            slug: "smart",
            image: "/phone-number/smart.png",
          },
          {
            name: "Other",
            slug: "other",
            image: "/phone-number/other.png",
          },
        ],

      },

    ],
  },
  {
    name: "Computers & Accessories",
    slug: "computers-accessories",
    cateIcon: "/cateIcon/computers-accessories.png",
    subcategories: [
      {
        name: "Laptops", slug: "laptops", subcate: "/subcate/laptops.png",
        brands: [
          //16
          {
            name: "MG",
            slug: "mg",
            image: "/brands/mg.png",
          },
          {
            name: "Lexus",
            slug: "lexus",
            image: "/brands/lexus.png",
          },
          {
            name: "BMW",
            slug: "bmw",
            image: "/brands/bmw.png",
          },
          {
            name: "Ford",
            slug: "ford",
            image: "/brands/ford.png",
          },
        ],
      },
      {
        name: "Desktops", slug: "desktops", subcate: "/subcate/desktops.png",
        brands: [
          //13
          {
            name: "MG",
            slug: "mg",
            image: "/brands/mg.png",
          },
          {
            name: "Lexus",
            slug: "lexus",
            image: "/brands/lexus.png",
          },
          {
            name: "BMW",
            slug: "bmw",
            image: "/brands/bmw.png",
          },
          {
            name: "Ford",
            slug: "ford",
            image: "/brands/ford.png",
          },
        ],
      },
      {
        name: "All-in-One", slug: "all-in-one", subcate: "/subcate/all-in-one.png",
        brands: [
          //9
          {
            name: "MG",
            slug: "mg",
            image: "/brands/mg.png",
          },
          {
            name: "Lexus",
            slug: "lexus",
            image: "/brands/lexus.png",
          },
          {
            name: "BMW",
            slug: "bmw",
            image: "/brands/bmw.png",
          },
          {
            name: "Ford",
            slug: "ford",
            image: "/brands/ford.png",
          },
        ],
      },
      {
        name: "Monitors", slug: "monitors", subcate: "/subcate/monitors.png",
        brands: [
          //13
          {
            name: "MG",
            slug: "mg",
            image: "/brands/mg.png",
          },
          {
            name: "Lexus",
            slug: "lexus",
            image: "/brands/lexus.png",
          },
          {
            name: "BMW",
            slug: "bmw",
            image: "/brands/bmw.png",
          },
          {
            name: "Ford",
            slug: "ford",
            image: "/brands/ford.png",
          },
        ],
      },
      {
        name: "Printers & Scanners", slug: "printers-scanners", subcate: "/subcate/printers-scanners.png",
        brands: [
          //16
          {
            name: "MG",
            slug: "mg",
            image: "/brands/mg.png",
          },
          {
            name: "Lexus",
            slug: "lexus",
            image: "/brands/lexus.png",
          },
          {
            name: "BMW",
            slug: "bmw",
            image: "/brands/bmw.png",
          },
          {
            name: "Ford",
            slug: "ford",
            image: "/brands/ford.png",
          },
        ],
      },
      {
        name: "Parts & Accessories", slug: "parts-accessories-c", subcate: "/subcate/parts-accessories-c.png",
        brands: [
          //17
          {
            name: "MG",
            slug: "mg",
            image: "/brands/mg.png",
          },
          {
            name: "Lexus",
            slug: "lexus",
            image: "/brands/lexus.png",
          },
          {
            name: "BMW",
            slug: "bmw",
            image: "/brands/bmw.png",
          },
          {
            name: "Ford",
            slug: "ford",
            image: "/brands/ford.png",
          },
        ],
      },
      { name: "Softwares", slug: "softwares", subcate: "/subcate/softwares.png" },

    ],
  },
  {
    name: "Electronics & Appliances",
    slug: "electronics-appliances",
    cateIcon: "/cateIcon/electronics-appliances.png",
    subcategories: [
      { name: "Washing Machines & Dryers", slug: "washing-machines-and-dryers", subcate: "/electronics/washing-machines-and-dryers.png" },
      { name: "Fridges & Freezers", slug: "fridges-and-freezers", subcate: "/electronics/fridges-and-freezers.png" },
      { name: "Air Conditioning & Heating ", slug: "air-conditioning-and-heating", subcate: "/electronics/air-conditioning-and-heating.png" },
      { name: "Tools", slug: "tools", subcate: "/electronics/tools.png" },
      { name: "Machinery", slug: "machinery", subcate: "/electronics/machinery.png" },
      { name: "Consumer Electronics", slug: "consumer-electronics", subcate: "/electronics/consumer-electronics.png" },
      { name: "Security Camera", slug: "security-camera", subcate: "/electronics/security-camera.png" },
      { name: "Lighting", slug: "lighting", subcate: "/electronics/lighting.png" },
      {
        name: "Cameras & camcorders", slug: "cameras-camcorders", subcate: "/electronics/cameras-camcorders.png",
        Types: [
          //8
          {
            name: "Digital-cameras",
            slug: "digital-cameras",
            image: "/electronics/digital-cameras.png",
          },
          {
            name: "Camcorders",
            slug: "camcorders",
            image: "/electronics/camcorders.png",
          },
          {
            name: "Lens-filters",
            slug: "lens-filters",
            image: "/electronics/lens-filters.png",
          },
          {
            name: "Flashes-flash-acc",
            slug: "flashes-flash-acc",
            image: "/electronics/flashes-flash-acc.png",
          },
          {
            name: "Lighting-studio",
            slug: "lighting-studio",
            image: "/electronics/lighting-studio.png",
          },
          {
            name: "Cases-bags",
            slug: "cases-bags",
            image: "/electronics/cases-bags.png",
          },
          {
            name: "Batteries-chargers",
            slug: "batteries-chargers",
            image: "/electronics/batteries-chargers.png",
          },
          {
            name: "Other",
            slug: "other",
            image: "/electronics/other.png",
          },
        ],
      },
      {
        name: "TVs, Videos & Audios", slug: "tvs-videos-and-audios", subcate: "/electronics/tvs-videos-and-audios.png",
        Types: [
          //6
          {
            name: "Televisions",
            slug: "televisions",
            image: "/electronics/televisions.png",
          },
          {
            name: "Speakers",
            slug: "speakers",
            image: "/electronics/speakers.png",
          },
          {
            name: "Audio-interfaces",
            slug: "audio-interfaces",
            image: "/electronics/audio-interfaces.png",
          },
          {
            name: "Microphones",
            slug: "microphones",
            image: "/electronics/microphones.png",
          },
          {
            name: "Remotes",
            slug: "remotes",
            image: "/electronics/remotes.png",
          },
          {
            name: "Others",
            slug: "others",
            image: "/electronics/others.png",
          },
        ],
      },
      { name: "Home appliances", slug: "home-appliances", subcate: "/electronics/home-appliances.png" },
      { name: "Video games, consoles, toys", slug: "video-games-consoles-toys", subcate: "/electronics/video-games-consoles-toys.png" },

    ],
  },
  {
    name: "House & Land",
    slug: "house-land",
    cateIcon: "/cateIcon/house-land.png",
    subcategories: [
      {
        name: "House For Sale", slug: "house-for-sale", subcate: "/houses/house-for-sale.png",
        Types: [
          //4
          {
            name: "Flat",
            slug: "flat",
            image: "/houses/flat.png",
          },
          {
            name: "House",
            slug: "house",
            image: "/houses/house.png",
          },
          {
            name: "Shophouse",
            slug: "shophouse",
            image: "/houses/shophouse.png",
          },
          {
            name: "Villa",
            slug: "villa",
            image: "/houses/villa.png",
          },
        ],
      },
      {
        name: "House For Rent",
        slug: "house-for-rent",
        subcate: "/houses/house-for-rent.png",
        Types: [
          //4
          {
            name: "House",
            slug: "house",
            image: "/houses/house.png",
          },
          {
            name: "Flat",
            slug: "flat",
            image: "/houses/flat.png",
          },
          {
            name: "Villa",
            slug: "villa",
            image: "/houses/villa.png",
          },
          {
            name: "Shophouse",
            slug: "shophouse",
            image: "/houses/shophouse.png",
          },

        ],
      },
      { name: "Condo For Sale", slug: "condo-for-sale", subcate: "/houses/condo-for-sale.png" },
      { name: "Apartment For Rent ", slug: "apartment-for-rent", subcate: "/houses/apartment-for-rent.png" },
      { name: "Land For Sale ", slug: "land-for-sale", subcate: "/houses/land-for-sale.png" },
      { name: "Land For Rent", slug: "land-for-rent", subcate: "/houses/land-for-rent.png" },
      {
        name: "Commercial Properties For Sale", slug: "commercial-properties-for-sale", subcate: "/houses/commercial-properties-for-sale.png",
        Types: [
          //7
          {
            name: "Building",
            slug: "building",
            image: "/houses/building.png",
          },
          {
            name: "Factory",
            slug: "factory",
            image: "/houses/factory.png",
          },
          {
            name: "Hotel",
            slug: "hotel",
            image: "/houses/hotel.png",
          },
          {
            name: "Offices",
            slug: "offices",
            image: "/houses/offices.png",
          },
          {
            name: "Restaurant",
            slug: "restaurant",
            image: "/houses/restaurant.png",
          },
          {
            name: "Shop",
            slug: "shop",
            image: "/houses/shop.png",
          },
          {
            name: "Warehouse",
            slug: "warehouse",
            image: "/houses/warehouse.png",
          },
        ],
      },
      {
        name: "Commercial Properties For Rent", slug: "commercial-properties-for-rent", subcate: "/houses/commercial-properties-for-rent.png",
        Types: [
          //7
          {
            name: "Building",
            slug: "building",
            image: "/houses/building.png",
          },
          {
            name: "Factory",
            slug: "factory",
            image: "/houses/factory.png",
          },
          {
            name: "Hotel",
            slug: "hotel",
            image: "/houses/hotel.png",
          },
          {
            name: "Offices",
            slug: "offices",
            image: "/houses/offices.png",
          },
          {
            name: "Restaurant",
            slug: "restaurant",
            image: "/houses/restaurant.png",
          },
          {
            name: "Shop",
            slug: "shop",
            image: "/houses/shop.png",
          },
          {
            name: "Warehouse",
            slug: "warehouse",
            image: "/houses/warehouse.png",
          },
        ],
      },
      { name: "Room For Rent ", slug: "room-for-rent", subcate: "/houses/room-for-rent.png" },
      { name: "Properties Wanted", slug: "properties-wanted", subcate: "/houses/properties-wanted.png" },
      { name: "Agent Services", slug: "agent-services", subcate: "/houses/agent-services.png" },
      { name: "Others", slug: "others-properties", subcate: "/houses/others-properties.png" },

    ],
  },
  {
    name: "Jobs ",
    slug: "jobs",
    cateIcon: "/cateIcon/jobs.png",
    subcategories: [
      {
        name: "Accounting", slug: "accounting", subcate: "/subcate/accounting.png",
        Types: [
          //7 every jobs
          {
            name: "Full-time",
            slug: "full-time",
            image: "/jobs/full-time.png",
          },
          {
            name: "Part-time",
            slug: "part-time",
            image: "/jobs/part-time.png",
          },
          {
            name: "Internships",
            slug: "internships",
            image: "/jobs/internships.png",
          },
          {
            name: "Freelance",
            slug: "freelance",
            image: "/jobs/freelance.png",
          },
          {
            name: "Contract",
            slug: "contract",
            image: "/jobs/contract.png",
          },
          {
            name: "Volunteer",
            slug: "volunteer",
            image: "/jobs/volunteer.png",
          },
          {
            name: "Other-Jobs",
            slug: "other-jobs",
            image: "/jobs/other-jobs.png",
          },
        ],
      },
      { name: "Administration ", slug: "administration", subcate: "/subcate/administration.png" },
      { name: "Architecture/Engineering", slug: "architecture-engineering", subcate: "/subcate/architecture-engineering.png" },
      { name: "Assistant/Secretary", slug: "assistant-secretary", subcate: "/subcate/assistant-secretary.png" },
      { name: "Audit/Taxation", slug: "audit-taxation", subcate: "/subcate/audit-taxation.png" },
      { name: "Banking/Insurance", slug: "banking-insurance", subcate: "/subcate/banking-insurance.png" },
      { name: "Cashier/Receptionist", slug: "cashier-receptionist", subcate: "/subcate/cashier-receptionist.png" },
      { name: "Catering/Restaurant", slug: "catering-restaurant", subcate: "/subcate/catering-restaurant.png" },
      { name: "Cleaner/Maid", slug: "cleaner-maid", subcate: "/subcate/cleaner-maid.png" },
      { name: "Consultancy", slug: "consultancy", subcate: "/subcate/consultancy.png" },
      { name: "Customer Service", slug: "customer-service", subcate: "/subcate/customer-service.png" },
      { name: "Design ", slug: "design ", subcate: "/subcate/design.png" },
      { name: "Education/Training", slug: "education-training", subcate: "/subcate/education-training.png" },
      { name: "Finance", slug: "finance", subcate: "/subcate/finance.png" },
      { name: "Freight/Shipping/Delivery/Warehouse", slug: "freight-shipping-delivery-warehouse", subcate: "/subcate/freight-shipping-delivery-warehouse.png" },
      { name: "Hotel/Hospitality", slug: "hotel-hospitality", subcate: "/subcate/hotel-hospitality.png" },
      { name: "Human Resource", slug: "human-resource", subcate: "/subcate/human-resource.png" },
      { name: "Information Technology", slug: "information-technology", subcate: "/subcate/information-technology.png" },
      { name: "Lawyer/Legal", slug: "lawyer-legal-service", subcate: "/subcate/lawyer-legal-service.png" },
      { name: "Management", slug: "management", subcate: "/subcate/management.png" },
      { name: "Manufacturing", slug: "manufacturing", subcate: "/subcate/manufacturing.png" },
      { name: "Marketing", slug: "marketing", subcate: "/subcate/marketing.png" },
      { name: "Media/Advertising", slug: "media-advertising", subcate: "/subcate/media-advertising.png" },
      { name: "Medical/Health/Nursing", slug: "medical-health-nursing", subcate: "/subcate/medical-health-nursing.png" },
      { name: "Merchandising/Purchasing", slug: "merchandising-purchasing", subcate: "/subcate/merchandising-purchasing.png" },
      { name: "Operations", slug: "operations", subcate: "/subcate/operations.png" },
      { name: "Project Management", slug: "project-management", subcate: "/subcate/project-management.png" },
      { name: "Quality Control", slug: "quality-control", subcate: "/subcate/quality-control.png" },
      { name: "Resort/Casino", slug: "resort-casino", subcate: "/subcate/resort-casino.png" },
      { name: "Sales", slug: "sales", subcate: "/subcate/sales.png" },
      { name: "Security/Driver", slug: "security-driver", subcate: "/subcate/security-driver.png" },
      { name: "Technician", slug: "technician", subcate: "/subcate/technician.png" },
      { name: "Telecommunication", slug: "telecommunication", subcate: "/subcate/telecommunication.png" },
      { name: "Translation/Interpretation", slug: "translation-interpretation", subcate: "/subcate/translation-interpretation.png" },
      { name: "Travel Agent/Ticket Sales", slug: "travel-agent-ticket-sales", subcate: "/subcate/travel-agent-ticket-sales.png" },
      { name: "Others", slug: "others", subcate: "/subcate/others.png" },

    ],
  },
  {
    name: "Services",
    slug: "services",
    cateIcon: "/cateIcon/services.png",
    subcategories: [
      { name: "Accounting", slug: "accounting", subcate: "/subcate/accounting.png" },
      { name: "Administration ", slug: "administration", subcate: "/subcate/administration.png" },
      { name: "Architecture/Engineering", slug: "architecture-engineering", subcate: "/subcate/architecture-engineering.png" },
      { name: "Assistant/Secretary", slug: "assistant-secretary", subcate: "/subcate/assistant-secretary.png" },
      { name: "Audit/Taxation", slug: "audit-taxation", subcate: "/subcate/audit-taxation.png" },
      { name: "Banking/Insurance", slug: "banking-insurance", subcate: "/subcate/banking-insurance.png" },
      { name: "Cashier/Receptionist", slug: "cashier-receptionist", subcate: "/subcate/cashier-receptionist.png" },
      { name: "Catering/Restaurant", slug: "catering-restaurant", subcate: "/subcate/catering-restaurant.png" },
      { name: "Cleaner/Maid", slug: "cleaner-maid", subcate: "/subcate/cleaner-maid.png" },
      { name: "Consultancy", slug: "consultancy", subcate: "/subcate/consultancy.png" },
      { name: "Customer Service", slug: "customer-service", subcate: "/subcate/customer-service.png" },
      { name: "Design ", slug: "design ", subcate: "/subcate/design.png" },
      { name: "Education/Training", slug: "education-training", subcate: "/subcate/education-training.png" },
      { name: "Finance", slug: "finance", subcate: "/subcate/finance.png" },
      { name: "Freight/Shipping/Delivery/Warehouse", slug: "freight-shipping-delivery-warehouse", subcate: "/subcate/freight-shipping-delivery-warehouse.png" },
      { name: "Hotel/Hospitality", slug: "hotel-hospitality", subcate: "/subcate/hotel-hospitality.png" },
      { name: "Human Resource", slug: "human-resource", subcate: "/subcate/human-resource.png" },
      { name: "Information Technology", slug: "information-technology", subcate: "/subcate/information-technology.png" },
      { name: "Lawyer/Legal", slug: "lawyer-legal-service", subcate: "/subcate/lawyer-legal-service.png" },
      { name: "Management", slug: "management", subcate: "/subcate/management.png" },
      { name: "Manufacturing", slug: "manufacturing", subcate: "/subcate/manufacturing.png" },
      { name: "Marketing", slug: "marketing", subcate: "/subcate/marketing.png" },
      { name: "Operations", slug: "operations", subcate: "/subcate/operations.png" },
      { name: "Project Management", slug: "project-management", subcate: "/subcate/project-management.png" },


    ],
  },
  {
    name: "Fashion & Beauty",
    slug: "fashion-beauty",
    cateIcon: "/cateIcon/fashion-beauty.png",
    subcategories: [
      {
        name: "Women's Fashion", slug: "womens-fashion", subcate: "/fashion-beauty/womens-fashion.png",
        brands: [
          //6
          {
            name: "Women's Accessories",
            slug: "women-accessories",
            image: "/fashion-beauty/women-accessories.png",
          },
          {
            name: "Women's Clothing",
            slug: "women-clothing",
            image: "/fashion-beauty/women-clothing.png",
          },  
          {
            name: "Women's Handbags",
            slug: "women-handbags",
            image: "/fashion-beauty/women-handbags.png",
          },
          {
            name: "Women's Watches",
            slug: "women-watches",
            image: "/fashion-beauty/women-watches.png",
          },
          {
            name: "Women's Shoes",
            slug: "women-shoes",
            image: "/fashion-beauty/women-shoes.png",
          },
          {
            name: "Other",
            slug: "other",
            image: "/fashion-beauty/other.png",
          },
        ],
      },
      {
        name: "Men's Fashion", slug: "mens-fashion", subcate: "/fashion-beauty/mens-fashion.png",
        brands: [
          //6
          {
            name: "Men Accessories",
            slug: "men-accessories",
            image: "/fashion-beauty/men-accessories.png",
          },
          {
            name: "Men Clothing",
            slug: "men-clothing",
            image: "/fashion-beauty/men-clothing.png",
          },
          {
            name: "Men Wallets",
            slug: "men-wallets",
            image: "/fashion-beauty/men-wallets.png",
          },
          {
            name: "Men Shoes",
            slug: "men-shoes",
            image: "/fashion-beauty/men-shoes.png",
          },
          {
            name: "Men Watches",
            slug: "men-watches",
            image: "/fashion-beauty/men-watches.png",
          },
          {
            name: "Other",
            slug: "other",
            image: "/fashion-beauty/other.png",
          },
        ],
      },
      {
        name: "Baby & Kids ", slug: "baby-and-kids-fashion", subcate: "/fashion-beauty/baby-and-kids-fashion.png",
        brands: [
          //5
          {
            name: "Kid Clothing",
            slug: "kid-clothing",
            image: "/fashion-beauty/kid-clothing.png",
          },
          {
            name: "Kid Accessories",
            slug: "kid-accessories",
            image: "/fashion-beauty/kid-accessories.png",
          },
          {
            name: "Kid Shoes",
            slug: "kid-shoes",
            image: "/fashion-beauty/kid-shoes.png",
          },
          {
            name: "Kid Watches",
            slug: "kid-watches",
            image: "/fashion-beauty/kid-watches.png",
          },
          {
            name: "Other",
            slug: "other",
            image: "/fashion-beauty/other.png",
          },
        ],
      },
      {
        name: "Travel & Luggage", slug: "travel-and-luggage", subcate: "/fashion-beauty/travel-and-luggage.png",
        brands: [
          //4
          {
            name: "Backpacks",
            slug: "backpacks",
            image: "/fashion-beauty/backpacks.png",
          },
          {
            name: "Bags",
            slug: "bags",
            image: "/fashion-beauty/bags.png",
          },
          {
            name: "Luggage",
            slug: "luggage",
            image: "/fashion-beauty/luggage.png",
          },
          {
            name: "Other",
            slug: "other",
            image: "/fashion-beauty/other.png",
          },
        ],
      },
      {
        name: "Fashion Accessories", slug: "fashion-accessories", subcate: "/fashion-beauty/fashion-accessories.png",
        brands: [
          //7
          {
            name: "Rings",
            slug: "rings",
            image: "/fashion-beauty/rings.png",
          },
          {
            name: "Necklaces",
            slug: "necklaces",
            image: "/fashion-beauty/necklaces.png",
          },
          {
            name: "Earrings",
            slug: "earrings",
            image: "/fashion-beauty/earrings.png",
          },
          {
            name: "Jewelry Sets",
            slug: "jewelry-sets",
            image: "/fashion-beauty/jewelry-sets.png",
          },
          {
            name: "Jewelry Accessories",
            slug: "jewelry-accessories",
            image: "/fashion-beauty/jewelry-accessories.png",
          },
          {
            name: "Sunglasses",
            slug: "sunglasses",
            image: "/fashion-beauty/sunglasses.png",
          },
          {
            name: "Other",
            slug: "other",
            image: "/fashion-beauty/other.png",
          },
        ],
      },
      { name: "Beauty & Healthcare Products", slug: "beauty-healthcare-products", subcate: "/fashion-beauty/beauty-healthcare-products.png" },
    ],
  },
  {
    name: "Furniture & Decor",
    slug: "furniture-decor",
    cateIcon: "/cateIcon/furniture-decor.png",
    subcategories: [
      {
        name: "Tables & Desks", slug: "tables-and-desks", subcate: "/furniture/tables-and-desks.png",
        Types: [
          //7
          {
            name: "Dining Table ",
            slug: "dining-table",
            image: "",
          },
          {
            name: "Game Table",
            slug: "game-table",
            image: "",
          },
          {
            name: "Kids Desks ",
            slug: "kids-desks",
            image: "",
          },
          {
            name: "Office Desk ",
            slug: "office-desk",
            image: "",
          },
          {
            name: "Student Desk ",
            slug: "student-desk",
            image: "",
          },
          {
            name: "Wooden Table ",
            slug: "wooden-table",
            image: "",
          },
          {
            name: "Other",
            slug: "other",
            image: "",
          },
        ],
      },
      {
        name: "Chairs & Sofas", slug: "chairs-and-sofas", subcate: "/furniture/chairs-and-sofas.png",
        Types: [
          //11
          {
            name: "Barber Chair & Salon Chair",
            slug: "barber-chair-salon-chair",
            image: "",
          },
          {
            name: "Dining Chair",
            slug: "dining-chair",
            image: "",
          },
          {
            name: "Gaming Chair",
            slug: "gaming-chair",
            image: "",
          },
          {
            name: "Kids Chairs&Seats",
            slug: "kids-chairs-seats",
            image: "",
          },
          {
            name: "Office Chair",
            slug: "office-chair",
            image: "",
          },
          {
            name: "Sofa",
            slug: "sofa",
            image: "",
          },
          {
            name: "Student Chair",
            slug: "student-chair",
            image: "",
          },
          {
            name: "Waiting Room Chair",
            slug: "waiting-room-chair",
            image: "",
          },
          {
            name: "Wheelchair",
            slug: "wheelchair",
            image: "",
          },
          {
            name: "Wooden Chair",
            slug: "wooden-chair",
            image: "",
          },
          {
            name: "Other",
            slug: "other",
            image: "",
          },

        ],
      },
      { name: "Wardrobes & Cabinets ", slug: "wardrobes-and-cabinets", subcate: "/furniture/wardrobes-and-cabinets.png" },
      { name: "wardrobes-and-cabinets", slug: "shelves-and-drawers", subcate: "/furniture/shelves-and-drawers.png" },
      { name: "Beds & Mattresses", slug: "beds-and-mattresses", subcate: "/furniture/beds-and-mattresses.png" },
      { name: "Curtain & Carpet ", slug: "curtain-and-carpet", subcate: "/furniture/curtain-and-carpet.png" },
      { name: "Other Furniture", slug: "other-furniture", subcate: "/furniture/other-furniture.png" },
      { name: "Kitchenware", slug: "kitchenware", subcate: "/furniture/kitchenware.png" },
      { name: "Household Items ", slug: "household-items", subcate: "/furniture/household-items.png" },
      { name: "Handicrafts-Paintings", slug: "handicrafts-paintings", subcate: "/furniture/handicrafts-paintings.png" },

    ],
  },
  {
    name: "Books, Sports & Hobbies",
    slug: "books-sports-hobbies",
    cateIcon: "/cateIcon/books-sports-hobbies.png",
    subcategories: [
      {
        name: "Musical Instruments", slug: "musical-instruments", subcate: "/sports-hobbies/musical-instruments.png",
        Types: [
          //11
          {
            name: "Guitars & Basses",
            slug: "guitars-and-basses",
            image: "/musics/guitars-and-basses.png",
          },
          {
            name: "Pianos & Keyboards",
            slug: "pianos-and-keyboards",
            image: "/musics/pianos-and-keyboards.png",
          },
          {
            name: "Drums",
            slug: "drums",
            image: "/musics/drums.png",
          },
          {
            name: "Amps & Effects",
            slug: "amps-and-effects",
            image: "/musics/amps-and-effects.png",
          },
          {
            name: "DJ",
            slug: "dj",
            image: "/musics/dj.png",
          },
          {
            name: "Headphones",
            slug: "headphones",
            image: "/musics/headphones.png",
          },
          {
            name: "Microphones",
            slug: "microphones",
            image: "/musics/microphones.png",
          },
          {
            name: "Recording",
            slug: "recording",
            image: "/musics/recording.png",
          },
          {
            name: "Traditional-instruments",
            slug: "traditional-instruments",
            image: "/musics/traditional-instruments.png",
          },
          {
            name: "Accessories",
            slug: "accessories",
            image: "/musics/accessories.png",
          },
          {
            name: "Other",
            slug: "other",
            image: "/musics/other.png",
          },
        ],
      },
      { name: "Fishing ", slug: "fishing", subcate: "/sports-hobbies/fishing.png" },
      { name: "Hike & Camp", slug: "hike-and-camp", subcate: "/sports-hobbies/hike-and-camp.png" },
      { name: "CDS, DVDS, VHS", slug: "cds-dvds-vhs", subcate: "/sports-hobbies/cds-dvds-vhs.png" },
      { name: "Books", slug: "books", subcate: "/sports-hobbies/books.png" },
      { name: "Sports Equipment", slug: "sports-equipment", subcate: "/sports-hobbies/sports-equipment.png" },
      { name: "Others", slug: "others", subcate: "/sports-hobbies/others.png" },

    ],
  },
  {
    name: "Pets",
    slug: "pets",
    cateIcon: "/cateIcon/pets.png",
    subcategories: [
      { name: "Dogs ", slug: "dogs", subcate: "/subcate/dogs.png" },
      { name: "Cats", slug: "cats", subcate: "/subcate/cats.png" },
      { name: "Birds", slug: "birds", subcate: "/subcate/birds.png" },
      { name: "Fish", slug: "fish", subcate: "/subcate/fish.png" },
      { name: "Pet Food", slug: "pet-food", subcate: "/subcate/pet-food.png" },
      { name: "Pet Accessories", slug: "pet-accessories", subcate: "/subcate/pet-accessories.png" },
      { name: "Other pets ", slug: "other-pets", subcate: "/subcate/others.png" },

    ],
  },
  {
    name: "Foods",
    slug: "foods",
    cateIcon: "/cateIcon/foods.png",
    subcategories: [
      { name: "Meat", slug: "meat", subcate: "/subcate/meat.png" },
      { name: "Seafood", slug: "seafood", subcate: "/subcate/seafood.png" },
      { name: "Fruits ", slug: "fruits", subcate: "/subcate/fruits.png" },
      { name: "Vegetables", slug: "vegetables", subcate: "/subcate/vegetables.png" },
      { name: "Beverages", slug: "beverages", subcate: "/subcate/beverages.png" },
      { name: "Grocery", slug: "grocery", subcate: "/subcate/grocery.png" },
      { name: "Bread & Bakery", slug: "bread-and-bakery", subcate: "/subcate/bread-and-bakery.png" },
      { name: "Beer & Wine", slug: "beer-and-wine", subcate: "/subcate/beer-and-wine.png" },
      { name: "Rice & Cereal ", slug: "rice-and-cereal", subcate: "/subcate/rice-and-cereal.png" },
      { name: "Other Foods", slug: "other-foods", subcate: "/subcate/others-vihicles.png" },

    ],
  },
]




