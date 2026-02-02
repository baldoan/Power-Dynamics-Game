// GAME STATE MANAGEMENT
const gameState = {
    turn: 1,
    currentLocation: 'office',
    currentScene: 'intro',
    
    // Hidden trust scores (never shown numerically to player)
    trust: {
        sarah: 0,
        marcus: 0,
        elena: 0,
        james: 0,
        rachelMorris: 0,
        thomasAnderson: 0
    },
    
    // Hidden narrative alignment
    narrative: {
        riskFraming: null,        // 'opportunity', 'mitigation', or 'authority'
        cashConfidence: null,     // 'partnership', 'data', or 'directive'
        inventoryFear: null,      // 'creative', 'financial', or 'mandate'
        sarahBoardPrep: null      // 'coalition', 'numbers', or 'weak'
    },
    
    // Relationship tracking
    relationships: {
        sarahMeeting: false,
        marcusMeeting: false,
        elenaMeeting: false,
        sarahBoardPrepped: false,
        allThreeAligned: false,
        rachelMorrisMet: false,
        thomasAndersonMet: false,
        // Damage and repair tracking
        sarahDamaged: false,
        marcusDamaged: false,
        elenaDamaged: false,
        sarahRepaired: false,
        marcusRepaired: false,
        elenaRepaired: false
    },
    
    // Invisible political capital
    politicalCapital: 5,
    
    // Sequencing tracker
    sequencing: [],
    
    // Available locations
    availableLocations: ['office', 'sarahOffice', 'marcusOffice', 'elenaOffice'],
    
    // Messages and notes
    messages: [],
    notes: ['Strategy approved in principle. Board wants proof of operational buy-in before committing €40m.'],
    
    // Game flags
    flags: {
        boardMeetingScheduled: false,
        fundingApproved: false,
        gameOver: false
    }
};

// LOCATION DEFINITIONS
const locations = {
    office: {
        name: "Your Office",
        detail: "CEO Suite",
        locked: false,
        scene: 'ceo_office'
    },
    sarahOffice: {
        name: "Sarah's Office",
        detail: "CFO, Finance Wing",
        locked: false,
        scene: 'cfo_office'
    },
    marcusOffice: {
        name: "Marcus's Office",
        detail: "Head of Retail",
        locked: false,
        scene: 'retail_office'
    },
    elenaOffice: {
        name: "Elena's Studio",
        detail: "Head of Merchandising",
        locked: false,
        scene: 'merchandising_studio'
    },
    jamesOffice: {
        name: "Board Room",
        detail: "Executive Floor",
        locked: true,
        scene: 'boardroom'
    },
    restaurant: {
        name: "The Albright",
        detail: "Off-site",
        locked: true,
        scene: 'restaurant'
    },
    rachelOffice: {
        name: "Rachel Morris's Office",
        detail: "Board Member",
        locked: false,
        scene: 'board_office'
    },
    thomasOffice: {
        name: "Thomas Anderson's Office",
        detail: "Board Member",
        locked: false,
        scene: 'board_office'
    }
};