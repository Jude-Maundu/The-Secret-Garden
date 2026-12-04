export function getInitials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export const team = [
  {
    number: "01",
    name: "Vanessa Wanjiku",
    role: "Food & Beverage Manager / General Manager",
    shortRole: "General Manager",
    department: "General Management",
    presentationId: "general-management",
    presentationSection: "Business Overview",
    presentationTime: "4 MIN",
    photo: "/images/team/Vanessa.jpeg",
    chapters: [
      { label: "Our Story", id: "concept" },
      { label: "Discover Concept", id: "discover-concept" },
      { label: "Vision & Mission", id: "vision-mission" },
      { label: "Objectives & Values", id: "objectives" },
      { label: "Org Structure", id: "management-structure" },
      { label: "Management Team", id: "team" },
    ],
    summary:
      "Leads the overall vision, food and beverage operation, team supervision and guest standards across The Secret Garden.",
    responsibilities: [
      "Staff management and supervision.",
      "Customer service management.",
      "Sales and revenue management.",
      "Food and beverage quality.",
      "Stock control and proper storage.",
      "Operational coordination.",
    ],
  },
  {
    number: "02",
    name: "Balqeesa Rashid",
    role: "Restaurant & Service Manager",
    shortRole: "Restaurant Manager",
    department: "Restaurant Operations",
    presentationId: "restaurant-operations",
    presentationSection: "Guest Experience & Operations",
    presentationTime: "4 MIN",
    photo: "/images/team/Restaurant%20manager.jpeg",
    chapters: [
      { label: "Guest Experience", id: "experience" },
      { label: "Guest Journey", id: "guest-journey" },
      { label: "Seating & Operations", id: "operations" },
      { label: "Reservations & Events", id: "booking-panel" },
    ],
    highlights: [
      "Young adults, families & corporate guests",
      "4-step guest journey",
      "200-seat four-zone layout",
    ],
    summary:
      "Coordinates daily floor operations, reservations, table readiness and attentive guest service.",
    responsibilities: [
      "Daily restaurant operations.",
      "Staff duties and supervision.",
      "Manage reservations and seating for everyday dining.",
      "Coordinate advance bookings for corporate events and private functions.",
      "Confirm guest numbers, event requirements, seating plans and setup details.",
      "Communicate booking changes and special requests to the kitchen and service teams.",
      "Customer service.",
      "Table setup and cleanliness.",
      "Coordination with the kitchen.",
    ],
  },
  {
    number: "03",
    name: "Valemmy Osimbo",
    role: "Culinary & Menu Manager",
    shortRole: "Culinary Manager",
    department: "Culinary & Menu",
    presentationId: "culinary-presentation",
    presentationSection: "Menu & Kitchen Standards",
    presentationTime: "4 MIN",
    photo: "/images/team/Valemy.jpeg",
    chapters: [
      { label: "Our Menu", id: "priced-menu" },
      { label: "Service Periods", id: "service-periods" },
      { label: "Service Styles", id: "service-styles" },
      { label: "Kitchen Standards", id: "culinary-standards" },
    ],
    highlights: [
      "Farm-to-table seasonal menu",
      "All-day service periods",
      "Live cooking & HACCP standards",
    ],
    summary:
      "Leads menu development, recipe standardisation, kitchen supervision and food safety compliance.",
    responsibilities: [
      "Menu planning and development.",
      "Food preparation and quality.",
      "Kitchen staff supervision.",
      "Recipe standardisation.",
      "Food safety and HACCP compliance.",
      "Portion control and food-cost management.",
    ],
  },
  {
    number: "04",
    name: "Blessing Katunge",
    role: "Finance & Cost Control Manager",
    shortRole: "Finance Manager",
    department: "Finance & Cost Control",
    presentationId: "finance-presentation",
    presentationSection: "Financial Feasibility",
    presentationTime: "4 MIN",
    photo: "/images/team/Financial%20Manager.jpeg",
    chapters: [
      { label: "Financial Overview", id: "financial-overview" },
      { label: "Start-up & Operating Costs", id: "capital-costs" },
      { label: "Sales & Profit Projections", id: "finance-projections" },
      { label: "Opening Readiness", id: "opening-readiness" },
    ],
    highlights: [
      "Start-up CAPEX breakdown",
      "Monthly OPEX & cost control",
      "Sales mix & operating profit",
    ],
    summary:
      "Oversees budgeting, financial reporting, supplier payments and disciplined food and beverage cost control.",
    responsibilities: [
      "Budget preparation and management.",
      "Financial records and reports.",
      "Monitoring operating expenses.",
      "Food and beverage cost control.",
      "Supplier payments.",
      "Stock and inventory cost monitoring.",
    ],
  },
  {
    number: "05",
    name: "Ida Kendi",
    role: "Marketing & Guest Experience Manager",
    shortRole: "Marketing Manager",
    department: "Marketing & Guest Experience",
    presentationId: "marketing-presentation",
    presentationSection: "Growth & Brand Strategy",
    presentationTime: "4 MIN",
    photo: "/images/team/Marketing%20manager.jpeg",
    highlights: [
      "Marketing objectives & target audiences",
      "The 4Ps and digital campaign plan",
      "Guest journey & performance measures",
    ],
    chapters: [
      { label: "Marketing Approach", id: "marketing-approach" },
      { label: "Marketing Objectives", id: "marketing-objectives" },
      { label: "Target Market", id: "target-market" },
      { label: "Marketing Mix", id: "marketing-mix" },
      { label: "Digital Marketing", id: "digital-marketing" },
      { label: "Guest Journey", id: "guest-experience-journey" },
    ],
    summary:
      "Drives marketing strategy, brand awareness, social-media presence, partnerships and guest retention.",
    responsibilities: [
      "Marketing strategy development.",
      "Brand awareness.",
      "Social-media management.",
      "Promotional campaigns.",
      "Customer acquisition and retention.",
      "Business partnerships.",
    ],
  },
];
