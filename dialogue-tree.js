// COMPLETE DIALOGUE TREE
// All scenes, choices, and consequences

const dialogueTree = {
    intro: {
        text: "You've been CEO for six weeks. The board approved your transformation strategy in principle, but they want proof that operations is on board before releasing €40 million in funding.\n\nYou have fourteen weeks to secure it.\n\nThe board consists of Chair James Rothwell and two key members: Rachel Morris (operations expert) and Thomas Anderson (strategy consultant). Each has their own perspective.\n\nThe clock starts now.",
        choices: [{ text: "Begin", next: 'office_start' }]
    },

    office_start: {
        location: 'office',
        text: "Your office overlooks the city. On your desk: a funding proposal, the org chart, and three meeting invites from your executive team. Where do you start?",
        choices: [
            { text: "Visit Sarah (CFO)", next: 'go_sarah', action: 'travel_sarah' },
            { text: "Visit Marcus (Retail)", next: 'go_marcus', action: 'travel_marcus' },
            { text: "Visit Elena (Merchandising)", next: 'go_elena', action: 'travel_elena' },
            { text: "Review proposal alone", next: 'review_alone', action: 'think' }
        ]
    },

    review_alone: {
        location: 'office',
        text: "You spend the week analyzing financial models. The numbers are sound, but numbers don't fund themselves. You'll need people on board.",
        choices: [{ text: "Continue", next: 'office_start', action: 'advance_turn' }],
        consequence: { trust: { james: -1 }, politicalCapital: -1 }
    },

    // SARAH SCENES
    go_sarah: {
        location: 'sarahOffice',
        speaker: { name: "Sarah Chen", title: "Chief Financial Officer" },
        text: "Sarah looks up from a spreadsheet. \"The strategy looks bold on paper. The board wants €40m committed, but they're nervous. They'll look to me to frame the risk. How are you thinking about this?\"",
        choices: [
            { text: "\"This is about growth opportunity—expanding margin and market share.\"", next: 'sarah_opportunity', action: 'set_risk_opportunity' },
            { text: "\"This is about mitigating future risk—staying competitive or declining.\"", next: 'sarah_mitigation', action: 'set_risk_mitigation' },
            { text: "\"The board already approved it. Your job is to execute.\"", next: 'sarah_authority', action: 'set_risk_authority' }
        ]
    },

    sarah_opportunity: {
        speaker: { name: "Sarah Chen", title: "Chief Financial Officer" },
        text: "\"Growth narrative. That works if Retail and Merchandising can show credible upside. If they can't, I'll look exposed. Are you building that coalition, or am I out here alone?\"",
        choices: [
            { text: "\"I'll make sure we're all aligned before we go to the board.\"", next: 'sarah_opportunity_coalition', action: 'sarah_trust_plus' },
            { text: "\"I'll present the case. You back the financials.\"", next: 'sarah_opportunity_solo', action: 'sarah_trust_neutral' }
        ],
        consequence: { narrative: { riskFraming: 'opportunity' } }
    },

    sarah_mitigation: {
        speaker: { name: "Sarah Chen", title: "Chief Financial Officer" },
        text: "\"Risk mitigation. I can sell that to the board—if operations actually believes the risk is real. But if Marcus and Elena think this is optional, I'm the only one talking about burning platforms. That won't work.\"",
        choices: [
            { text: "\"I'll make sure they understand the stakes.\"", next: 'sarah_mitigation_align', action: 'sarah_trust_plus' },
            { text: "\"You frame it as risk. I'll handle the rest.\"", next: 'sarah_mitigation_solo', action: 'sarah_trust_minus' }
        ],
        consequence: { narrative: { riskFraming: 'mitigation' } }
    },

    sarah_authority: {
        speaker: { name: "Sarah Chen", title: "Chief Financial Officer" },
        text: "Sarah's expression hardens. \"The board approved a concept, not a budget. If you think authority moves money, you're going to learn otherwise. I'm not putting my credibility behind something the organization doesn't want.\" She turns back to her screen.",
        choices: [{ text: "Leave", next: 'office_return', action: 'advance_turn' }],
        consequence: { trust: { sarah: -3 }, narrative: { riskFraming: 'authority' }, politicalCapital: -2, relationships: { sarahDamaged: true } }
    },

    sarah_opportunity_coalition: {
        speaker: { name: "Sarah Chen", title: "Chief Financial Officer" },
        text: "\"Good. Then go build it. I'll hold the financial narrative, but I need Marcus and Elena genuinely bought in—not just compliant.\"",
        choices: [{ text: "\"Understood.\"", next: 'office_return', action: 'advance_turn' }],
        consequence: { trust: { sarah: 2 }, relationships: { sarahMeeting: true } }
    },

    sarah_opportunity_solo: {
        speaker: { name: "Sarah Chen", title: "Chief Financial Officer" },
        text: "\"Alright. But if operations pushes back in the boardroom, don't expect me to rescue it.\"",
        choices: [{ text: "\"Fair enough.\"", next: 'office_return', action: 'advance_turn' }],
        consequence: { trust: { sarah: 0 }, relationships: { sarahMeeting: true } }
    },

    sarah_mitigation_align: {
        speaker: { name: "Sarah Chen", title: "Chief Financial Officer" },
        text: "\"Alright. If you can get Marcus and Elena genuinely concerned about the competitive threat, I can build a compelling risk case.\"",
        choices: [{ text: "\"I'll work on that.\"", next: 'office_return', action: 'advance_turn' }],
        consequence: { trust: { sarah: 2 }, relationships: { sarahMeeting: true } }
    },

    sarah_mitigation_solo: {
        speaker: { name: "Sarah Chen", title: "Chief Financial Officer" },
        text: "\"Then you're setting me up to be the doomsayer while everyone else stays optimistic. That's not a dynamic I can win with.\"",
        choices: [{ text: "Leave", next: 'office_return', action: 'advance_turn' }],
        consequence: { trust: { sarah: -1 }, relationships: { sarahMeeting: true } }
    },

    // MARCUS SCENES
    go_marcus: {
        location: 'marcusOffice',
        speaker: { name: "Marcus Webb", title: "Head of Retail Operations" },
        text: "Marcus wraps up a video call with a store manager. \"The strategy's interesting, but I need to know: are we doing this together, or is this a CFO project I'm supposed to implement?\"",
        choices: [
            { text: "\"This only works if you're genuinely bought in. What do you need?\"", next: 'marcus_partnership', action: 'set_cash_partnership' },
            { text: "\"The data shows this will improve cash flow. Let me walk you through it.\"", next: 'marcus_data', action: 'set_cash_data' },
            { text: "\"This is the direction. I need you to execute it.\"", next: 'marcus_directive', action: 'set_cash_directive' }
        ]
    },

    marcus_partnership: {
        speaker: { name: "Marcus Webb", title: "Head of Retail Operations" },
        text: "\"I need to know Elena's on board. If Merchandising floods me with inventory I can't sell, I'm holding the bag. Have you talked to her yet?\"",
        choices: [
            { text: "\"Not yet. What's your relationship with her like?\"", next: 'marcus_partnership_explore', action: 'marcus_trust_plus' },
            { text: "\"I'll make sure she's aligned before we proceed.\"", next: 'marcus_partnership_commit', action: 'marcus_trust_plus' }
        ],
        consequence: { narrative: { cashConfidence: 'partnership' } }
    },

    marcus_data: {
        speaker: { name: "Marcus Webb", title: "Head of Retail Operations" },
        text: "\"I've seen the models. They assume Elena's forecasts are accurate and I can move product at full margin. Reality? She over-buys, I discount, cash flow suffers. Show me how this fixes that dynamic.\"",
        choices: [
            { text: "\"Fair point. What would it take to fix the dynamic?\"", next: 'marcus_data_explore', action: 'marcus_trust_neutral' },
            { text: "\"The model accounts for that.\"", next: 'marcus_data_insist', action: 'marcus_trust_minus' }
        ],
        consequence: { narrative: { cashConfidence: 'data' } }
    },

    marcus_directive: {
        speaker: { name: "Marcus Webb", title: "Head of Retail Operations" },
        text: "Marcus leans back, arms crossed. \"Understood. I'll execute. But when Elena's forecasts don't match reality and we're drowning in inventory, remember: you told me to execute, not to think.\"",
        choices: [{ text: "Leave", next: 'office_return', action: 'advance_turn' }],
        consequence: { trust: { marcus: -3 }, narrative: { cashConfidence: 'directive' }, politicalCapital: -2, relationships: { marcusDamaged: true } }
    },

    marcus_partnership_explore: {
        speaker: { name: "Marcus Webb", title: "Head of Retail Operations" },
        text: "\"Honestly? Strained. She thinks I don't understand brand vision. I think she doesn't understand working capital. If you can get us in a room together with a shared goal, maybe we can make this work.\"",
        choices: [{ text: "\"I'll set that up.\"", next: 'marcus_partnership_good', action: 'unlock_dinner' }],
        consequence: { trust: { marcus: 2 }, relationships: { marcusMeeting: true } }
    },

    marcus_partnership_commit: {
        speaker: { name: "Marcus Webb", title: "Head of Retail Operations" },
        text: "\"Good. Because I'm not fighting Elena in the boardroom. Either we're aligned, or I'm going to surface every risk I see.\"",
        choices: [{ text: "\"Understood.\"", next: 'office_return', action: 'advance_turn' }],
        consequence: { trust: { marcus: 1 }, relationships: { marcusMeeting: true } }
    },

    marcus_data_explore: {
        speaker: { name: "Marcus Webb", title: "Head of Retail Operations" },
        text: "\"We'd need a real partnership with Merchandising—shared accountability for margin. That's a cultural shift. Can you make that happen?\"",
        choices: [{ text: "\"Yes. Let's do it.\"", next: 'marcus_data_commit', action: 'marcus_trust_plus' }],
        consequence: { trust: { marcus: 1 }, relationships: { marcusMeeting: true } }
    },

    marcus_data_insist: {
        speaker: { name: "Marcus Webb", title: "Head of Retail Operations" },
        text: "\"Alright. Hope you're right.\" He turns back to his emails, unconvinced.",
        choices: [{ text: "Leave", next: 'office_return', action: 'advance_turn' }],
        consequence: { trust: { marcus: -1 }, relationships: { marcusMeeting: true } }
    },

    marcus_partnership_good: {
        speaker: { name: "Marcus Webb", title: "Head of Retail Operations" },
        text: "\"Good. Set it up outside the office—somewhere we can actually talk. I'll come with an open mind.\"",
        choices: [{ text: "\"I will.\"", next: 'office_return', action: 'advance_turn' }]
    },

    marcus_data_commit: {
        speaker: { name: "Marcus Webb", title: "Head of Retail Operations" },
        text: "\"Then I'm in. But I need to see Elena bought into the same accountability model.\"",
        choices: [{ text: "\"I'll make it happen.\"", next: 'office_return', action: 'advance_turn' }]
    },

    // ELENA SCENES
    go_elena: {
        location: 'elenaOffice',
        speaker: { name: "Elena Kozlov", title: "Head of Merchandising" },
        text: "Elena's studio is filled with fabric samples and mood boards. \"I've read the strategy. It's aggressive. My question is: are you asking me to be creative, or are you asking me to hit financial targets?\"",
        choices: [
            { text: "\"Both. This only works if the product is genuinely compelling.\"", next: 'elena_creative', action: 'set_inventory_creative' },
            { text: "\"The targets are what matter. Creativity within those constraints.\"", next: 'elena_financial', action: 'set_inventory_financial' },
            { text: "\"I need you to deliver what the strategy requires.\"", next: 'elena_mandate', action: 'set_inventory_mandate' }
        ]
    },

    elena_creative: {
        speaker: { name: "Elena Kozlov", title: "Head of Merchandising" },
        text: "\"Good. Because if Marcus is going to pressure me to play it safe, the product will be mediocre and the strategy will fail anyway. How are you managing that dynamic?\"",
        choices: [
            { text: "\"I'm working to get you and Marcus aligned on shared goals.\"", next: 'elena_creative_align', action: 'elena_trust_plus' },
            { text: "\"You focus on product. I'll handle Marcus.\"", next: 'elena_creative_protect', action: 'elena_trust_neutral' }
        ],
        consequence: { narrative: { inventoryFear: 'creative' } }
    },

    elena_financial: {
        speaker: { name: "Elena Kozlov", title: "Head of Merchandising" },
        text: "\"Then you're asking me to design by committee. That's how we got here. If you want transformation, you need to trust me—or find someone else.\"",
        choices: [
            { text: "\"You're right. I trust you. What do you need?\"", next: 'elena_financial_trust', action: 'elena_trust_plus' },
            { text: "\"The constraints are real. Work within them.\"", next: 'elena_financial_firm', action: 'elena_trust_minus' }
        ],
        consequence: { narrative: { inventoryFear: 'financial' } }
    },

    elena_mandate: {
        speaker: { name: "Elena Kozlov", title: "Head of Merchandising" },
        text: "Elena's face closes off. \"Understood. I'll deliver exactly what the strategy document says. Don't expect magic.\" She turns back to her work.",
        choices: [{ text: "Leave", next: 'office_return', action: 'advance_turn' }],
        consequence: { trust: { elena: -3 }, narrative: { inventoryFear: 'mandate' }, politicalCapital: -2, relationships: { elenaDamaged: true } }
    },

    elena_creative_align: {
        speaker: { name: "Elena Kozlov", title: "Head of Merchandising" },
        text: "\"That's what I need to hear. If Marcus and I are genuinely partners—not adversaries—I can take creative risks. Set that up, and I'm all in.\"",
        choices: [{ text: "\"I will.\"", next: 'elena_creative_good', action: 'unlock_dinner_check' }],
        consequence: { trust: { elena: 2 }, relationships: { elenaMeeting: true } }
    },

    elena_creative_protect: {
        speaker: { name: "Elena Kozlov", title: "Head of Merchandising" },
        text: "\"Alright. But if he's second-guessing every decision in the boardroom, I'm going to push back publicly.\"",
        choices: [{ text: "\"Understood.\"", next: 'office_return', action: 'advance_turn' }],
        consequence: { trust: { elena: 0 }, relationships: { elenaMeeting: true } }
    },

    elena_financial_trust: {
        speaker: { name: "Elena Kozlov", title: "Head of Merchandising" },
        text: "\"I need Marcus to stop treating me like the enemy. If we're both accountable for margin—not just me for cost and him for revenue—we can make bold choices together. Can you create that?\"",
        choices: [{ text: "\"Yes. That's exactly the plan.\"", next: 'elena_financial_good', action: 'unlock_dinner_check' }],
        consequence: { trust: { elena: 1 }, relationships: { elenaMeeting: true } }
    },

    elena_financial_firm: {
        speaker: { name: "Elena Kozlov", title: "Head of Merchandising" },
        text: "\"Then expect safe, incremental product. Good luck transforming anything with that.\"",
        choices: [{ text: "Leave", next: 'office_return', action: 'advance_turn' }],
        consequence: { trust: { elena: -2 }, relationships: { elenaMeeting: true } }
    },

    elena_creative_good: {
        speaker: { name: "Elena Kozlov", title: "Head of Merchandising" },
        text: "\"Perfect. Get us in a room—off-site, where we can talk honestly. I'll bring an open mind.\"",
        choices: [{ text: "\"I'll arrange it.\"", next: 'office_return', action: 'advance_turn' }]
    },

    elena_financial_good: {
        speaker: { name: "Elena Kozlov", title: "Head of Merchandising" },
        text: "\"Good. Make it happen, and I'll show you what's possible.\"",
        choices: [{ text: "\"Deal.\"", next: 'office_return', action: 'advance_turn' }]
    },

    // REDEMPTION PATHS - Repairing Damaged Relationships
    // Using the trust-building framework: Logic, Empathy, Authenticity
    
    repair_sarah: {
        location: 'sarahOffice',
        speaker: { name: "Sarah Chen", title: "Chief Financial Officer" },
        text: "You return to Sarah's office. She looks up, guarded. \"I wasn't expecting you back. What do you want?\"",
        choices: [
            { text: "\"I was wrong. I treated you as someone to direct instead of a partner to work with. I'm sorry.\" (Authenticity)", next: 'repair_sarah_authenticity', action: 'repair_approach_authenticity' },
            { text: "\"I understand now—you need to see genuine operational alignment to back this financially. How can I help build that?\" (Empathy)", next: 'repair_sarah_empathy', action: 'repair_approach_empathy' },
            { text: "\"The math still works. If we align on the financial case, we can show the board it's viable.\" (Logic)", next: 'repair_sarah_logic', action: 'repair_approach_logic' }
        ]
    },

    repair_sarah_authenticity: {
        speaker: { name: "Sarah Chen", title: "Chief Financial Officer" },
        text: "Sarah pauses, studying your face. \"That's... not easy to say. I appreciate it.\" She leans forward. \"Here's the truth: I can't risk my credibility on a strategy that operations doesn't truly believe in. Show me they're genuinely aligned—not just compliant—and I'll champion this.\"",
        choices: [{ text: "\"I understand. I'll build that coalition properly.\"", next: 'repair_sarah_success', action: 'advance_turn' }],
        consequence: { 
            trust: { sarah: 4 }, 
            relationships: { sarahDamaged: false, sarahRepaired: true },
            notes: ['Rebuilt trust with Sarah through authenticity - acknowledging mistake and showing genuine change.'],
            politicalCapital: 1
        }
    },

    repair_sarah_empathy: {
        speaker: { name: "Sarah Chen", title: "Chief Financial Officer" },
        text: "Sarah's expression softens. \"Yes. Exactly. I'm not being difficult—I'm protecting both of us. If Marcus and Elena aren't truly bought in, the board will see it immediately. I need to see real partnership between them before I can confidently present the financial case.\"",
        choices: [{ text: "\"That makes complete sense. Let me work on that.\"", next: 'repair_sarah_success', action: 'advance_turn' }],
        consequence: { 
            trust: { sarah: 3 }, 
            relationships: { sarahDamaged: false, sarahRepaired: true },
            notes: ['Rebuilt trust with Sarah through empathy - understanding her perspective and constraints.']
        }
    },

    repair_sarah_logic: {
        speaker: { name: "Sarah Chen", title: "Chief Financial Officer" },
        text: "\"The financial case was never the problem. The problem is execution risk. Boards fund teams, not spreadsheets.\" She sighs. \"Look, you're still focused on the wrong thing. Come back when you understand that this is about people, not numbers.\"",
        choices: [{ text: "\"I see. I'll think about that.\"", next: 'repair_sarah_failed', action: 'advance_turn' }],
        consequence: { 
            trust: { sarah: 0 },
            notes: ['Attempted to repair relationship with Sarah using logic alone - insufficient for rebuilding trust.']
        }
    },

    repair_sarah_success: {
        speaker: { name: "Sarah Chen", title: "Chief Financial Officer" },
        text: "\"Good. We can work together now. But remember—this only works if you follow through. Don't make promises you won't keep.\"",
        choices: [{ text: "\"I won't. Thank you for giving me another chance.\"", next: 'office_return', action: 'advance_turn' }]
    },

    repair_sarah_failed: {
        text: "The conversation ends awkwardly. Sarah remains distant. Logic alone isn't enough to rebuild broken trust—you needed to show vulnerability or understanding.",
        choices: [{ text: "Leave", next: 'office_return', action: 'advance_turn' }]
    },

    repair_marcus: {
        location: 'marcusOffice',
        speaker: { name: "Marcus Webb", title: "Head of Retail Operations" },
        text: "Marcus looks up from a store performance report. \"Back again? I'm listening, but I'm skeptical.\"",
        choices: [
            { text: "\"I owe you an apology. I gave you an order instead of treating you as someone who understands this business better than I do.\" (Authenticity)", next: 'repair_marcus_authenticity', action: 'repair_approach_authenticity' },
            { text: "\"I realize now—you're caught between Elena's forecasts and store reality. That's an impossible position. What would actually help?\" (Empathy)", next: 'repair_marcus_empathy', action: 'repair_approach_empathy' },
            { text: "\"If we create shared KPIs between Retail and Merchandising—margin, not just revenue—would that solve the misalignment?\" (Logic)", next: 'repair_marcus_logic', action: 'repair_approach_logic' }
        ]
    },

    repair_marcus_authenticity: {
        speaker: { name: "Marcus Webb", title: "Head of Retail Operations" },
        text: "Marcus sets down his pen. \"Okay. That took guts.\" He leans back. \"Look, I don't need an apology as much as I need you to understand: I can execute anything if I'm set up to succeed. But that means Elena and I need to be working toward the same goal, not competing. Can you make that happen?\"",
        choices: [{ text: "\"Yes. I'll facilitate that partnership.\"", next: 'repair_marcus_success', action: 'advance_turn' }],
        consequence: { 
            trust: { marcus: 4 }, 
            relationships: { marcusDamaged: false, marcusRepaired: true },
            notes: ['Rebuilt trust with Marcus through authenticity - admitting overreach and showing respect for his expertise.'],
            politicalCapital: 1
        }
    },

    repair_marcus_empathy: {
        speaker: { name: "Marcus Webb", title: "Head of Retail Operations" },
        text: "Marcus nods slowly. \"Yes. Exactly. Every season, I get blamed for discounting when I'm just dealing with the inventory Elena bought. But she gets blamed when I don't sell through. We're both trying to succeed but set up to fight.\" He looks at you directly. \"Fix that dynamic, and I'm all in.\"",
        choices: [{ text: "\"I understand. Let me work on bringing you two together.\"", next: 'repair_marcus_success', action: 'advance_turn' }],
        consequence: { 
            trust: { marcus: 3 }, 
            relationships: { marcusDamaged: false, marcusRepaired: true },
            notes: ['Rebuilt trust with Marcus through empathy - recognizing his structural constraints.']
        }
    },

    repair_marcus_logic: {
        speaker: { name: "Marcus Webb", title: "Head of Retail Operations" },
        text: "\"Shared KPIs are fine, but that's process. The real issue is trust. Does Elena trust me enough to take risks? Do I trust her enough to give her creative freedom?\" He shakes his head. \"You're still treating this like a system design problem. It's a relationship problem.\"",
        choices: [{ text: "\"I see what you mean.\"", next: 'repair_marcus_failed', action: 'advance_turn' }],
        consequence: { 
            trust: { marcus: 0 },
            notes: ['Attempted to repair relationship with Marcus using logic alone - missed the human element.']
        }
    },

    repair_marcus_success: {
        speaker: { name: "Marcus Webb", title: "Head of Retail Operations" },
        text: "\"Alright. I'm willing to try again. But follow through this time—don't just tell us to work together. Help us actually do it.\"",
        choices: [{ text: "\"I will. Thank you.\"", next: 'office_return', action: 'advance_turn' }]
    },

    repair_marcus_failed: {
        text: "Marcus returns to his reports. The logic made sense, but it didn't address the broken trust. He needs to see vulnerability or understanding, not just solutions.",
        choices: [{ text: "Leave", next: 'office_return', action: 'advance_turn' }]
    },

    repair_elena: {
        location: 'elenaOffice',
        speaker: { name: "Elena Kozlov", title: "Head of Merchandising" },
        text: "Elena is reviewing fabric samples. She glances up briefly. \"If you're here to issue more mandates, save us both the time.\"",
        choices: [
            { text: "\"I was wrong. I treated your work like it's interchangeable when it's actually what differentiates us. I'm sorry.\" (Authenticity)", next: 'repair_elena_authenticity', action: 'repair_approach_authenticity' },
            { text: "\"I understand now—you need creative freedom, but you're constantly defending against Marcus's risk aversion. That's exhausting.\" (Empathy)", next: 'repair_elena_empathy', action: 'repair_approach_empathy' },
            { text: "\"What if we structured it so you and Marcus share accountability for margin? That aligns incentives without constraining creativity.\" (Logic)", next: 'repair_elena_logic', action: 'repair_approach_logic' }
        ]
    },

    repair_elena_authenticity: {
        speaker: { name: "Elena Kozlov", title: "Head of Merchandising" },
        text: "Elena stops what she's doing and looks at you fully. \"Thank you. That matters.\" She sets down the fabric. \"Here's what I need: Marcus needs to trust that I understand the financial implications of my choices. I do. But if he's going to second-guess every decision, I'll play it safe. And safe doesn't transform anything.\"",
        choices: [{ text: "\"I get it. Let me help build that trust between you two.\"", next: 'repair_elena_success', action: 'advance_turn' }],
        consequence: { 
            trust: { elena: 4 }, 
            relationships: { elenaDamaged: false, elenaRepaired: true },
            notes: ['Rebuilt trust with Elena through authenticity - recognizing her unique value and apologizing sincerely.'],
            politicalCapital: 1
        }
    },

    repair_elena_empathy: {
        speaker: { name: "Elena Kozlov", title: "Head of Merchandising" },
        text: "Elena's shoulders relax slightly. \"Yes. Exactly. Every creative decision becomes a battle. I'm not being reckless—I'm trying to create something customers actually want. But it's hard to innovate when you're constantly justifying yourself.\" She looks at you hopefully. \"Can you create space for both of us to do our best work?\"",
        choices: [{ text: "\"Yes. That's exactly what I want to do.\"", next: 'repair_elena_success', action: 'advance_turn' }],
        consequence: { 
            trust: { elena: 3 }, 
            relationships: { elenaDamaged: false, elenaRepaired: true },
            notes: ['Rebuilt trust with Elena through empathy - acknowledging the emotional toll of constant justification.']
        }
    },

    repair_elena_logic: {
        speaker: { name: "Elena Kozlov", title: "Head of Merchandising" },
        text: "\"Shared accountability isn't the issue—trust is. Does Marcus trust my judgment? Do I trust that he won't kill every bold idea?\" She shakes her head. \"You're still thinking about organizational structures. This is about whether we respect each other. Structure doesn't create that.\"",
        choices: [{ text: "\"You're right. I'm missing something.\"", next: 'repair_elena_failed', action: 'advance_turn' }],
        consequence: { 
            trust: { elena: 0 },
            notes: ['Attempted to repair relationship with Elena using logic alone - failed to address the trust issue.']
        }
    },

    repair_elena_success: {
        speaker: { name: "Elena Kozlov", title: "Head of Merchandising" },
        text: "\"Good. I'm willing to try again. But this only works if you actually facilitate a real partnership—not just tell us to get along.\"",
        choices: [{ text: "\"I understand. I'll do it right this time.\"", next: 'office_return', action: 'advance_turn' }]
    },

    repair_elena_failed: {
        text: "Elena returns to her work. The structural solution was reasonable, but it didn't address the broken relationship. She needed to hear understanding or genuine remorse, not just a system redesign.",
        choices: [{ text: "Leave", next: 'office_return', action: 'advance_turn' }]
    },

    // OFFICE HUB
    dinner_intro: {
        location: 'restaurant',
        text: "You've arranged dinner at The Albright with Marcus and Elena. The restaurant is quiet, intimate. They arrive separately, eyeing each other warily. You need to bridge this gap.",
        choices: [
            { text: "\"Let's talk about what success looks like for each of you.\"", next: 'dinner_success' },
            { text: "\"We need to align on accountability—shared margin targets.\"", next: 'dinner_accountability' },
            { text: "\"The board needs to see us unified. What would that take?\"", next: 'dinner_board' }
        ]
    },

    dinner_success: {
        speaker: { name: "Marcus Webb", title: "Head of Retail Operations" },
        text: "Marcus speaks first. \"I need predictable inventory that actually sells.\" Elena responds: \"I need room to innovate without being blamed for every clearance sale.\" The tension is obvious.",
        choices: [
            { text: "\"What if you were both accountable for margin together?\"", next: 'dinner_breakthrough', action: 'coalition_success' },
            { text: "\"Marcus, what if Elena had better sell-through data?\"", next: 'dinner_partial', action: 'coalition_partial' }
        ]
    },

    dinner_accountability: {
        speaker: { name: "Elena Kozlov", title: "Head of Merchandising" },
        text: "Elena leans forward. \"Shared accountability means shared upside too. If the product performs, Marcus, you don't get to claim it's all retail execution. Deal?\" Marcus nods slowly. \"Fair. If we're both on the hook, I'm willing to take more risk.\"",
        choices: [{ text: "\"Then let's build that into the board proposal.\"", next: 'dinner_breakthrough', action: 'coalition_success' }]
    },

    dinner_board: {
        speaker: { name: "Marcus Webb", title: "Head of Retail Operations" },
        text: "\"Unity means we solve the actual problem, not just look aligned. What's the actual problem?\" They look at each other, then at you.",
        choices: [
            { text: "\"The problem is you're optimizing different metrics. Let's fix that.\"", next: 'dinner_breakthrough', action: 'coalition_success' },
            { text: "\"The problem is the board wants proof. Let's give it to them.\"", next: 'dinner_partial', action: 'coalition_partial' }
        ]
    },

    dinner_breakthrough: {
        text: "Over the next two hours, something shifts. Marcus and Elena start finishing each other's sentences. They sketch out a new accountability model on a napkin. By the end, they're genuinely excited. This is the coalition you needed.",
        choices: [{ text: "\"This is it. Let's take this to Sarah and then the board.\"", next: 'office_return', action: 'advance_turn' }],
        consequence: { 
            trust: { marcus: 2, elena: 2, rachelMorris: 1, thomasAnderson: 1 },
            relationships: { allThreeAligned: true },
            politicalCapital: 3
        }
    },

    dinner_partial: {
        text: "The conversation is productive but transactional. They agree to collaborate, but the deeper trust isn't quite there. It's alignment, not alliance.",
        choices: [{ text: "\"This is progress. Let's keep building.\"", next: 'office_return', action: 'advance_turn' }],
        consequence: { trust: { marcus: 1, elena: 1 }, politicalCapital: 1 }
    },

    // SARAH BOARD PREP
    sarah_board_prep: {
        location: 'sarahOffice',
        speaker: { name: "Sarah Chen", title: "Chief Financial Officer" },
        text: "You meet with Sarah to align before the board. She spreads out financials. \"Walk me through how you want to position this. The board will look to me for the financial reality check.\"",
        choices: [
            { text: "\"Marcus and Elena are aligned on shared accountability. We present as a unified team.\"", next: 'sarah_prep_coalition' },
            { text: "\"The numbers speak for themselves. You validate the model, I handle the vision.\"", next: 'sarah_prep_numbers' }
        ]
    },

    sarah_prep_coalition: {
        speaker: { name: "Sarah Chen", title: "Chief Financial Officer" },
        text: "Sarah studies you carefully. \"If that's genuine—if Marcus and Elena really trust each other—then I can confidently back this. The board will see organizational alignment, not just financial projections.\" She nods. \"Let's do this.\"",
        choices: [{ text: "\"Perfect. See you in the boardroom.\"", next: 'office_return', action: 'advance_turn' }],
        consequence: {
            trust: { sarah: 3, james: 1 },
            narrative: { sarahBoardPrep: 'coalition' },
            relationships: { sarahBoardPrepped: true }
        }
    },

    sarah_prep_numbers: {
        speaker: { name: "Sarah Chen", title: "Chief Financial Officer" },
        text: "\"The numbers are solid, but boards don't fund spreadsheets. They fund teams. If the board senses any daylight between us and operations, they'll delay. I hope you've built that coalition.\"",
        choices: [{ text: "\"I have. Trust me.\"", next: 'office_return', action: 'advance_turn' }],
        consequence: {
            trust: { sarah: 0 },
            narrative: { sarahBoardPrep: 'numbers' },
            relationships: { sarahBoardPrepped: true }
        }
    },

    // BOARD MEMBER MEETINGS
    meet_rachel_morris: {
        location: 'rachelOffice',
        speaker: { name: "Rachel Morris", title: "Board Member (Operations)" },
        text: "Rachel has spent decades in retail operations. \"I've seen transformation strategies before. Most fail because of internal politics—Finance vs. Operations vs. Merchandising. How are you navigating that?\"",
        choices: [
            { text: "\"I've built a coalition. Marcus and Elena have aligned on shared margin accountability.\"", next: 'rachel_convinced' },
            { text: "\"I'm managing each relationship individually to ensure buy-in.\"", next: 'rachel_skeptical' },
            { text: "\"I'm using my authority as CEO to drive alignment.\"", next: 'rachel_negative' }
        ]
    },

    rachel_convinced: {
        speaker: { name: "Rachel Morris", title: "Board Member (Operations)" },
        text: "\"Shared accountability between Retail and Merchandising—that's the breakthrough. If you've actually achieved that, this strategy can work. That's rare and valuable.\" She smiles. \"You have my vote.\"",
        choices: [{ text: "\"Thank you, Rachel.\"", next: 'office_return', action: 'advance_turn' }],
        consequence: { trust: { rachelMorris: 3 }, relationships: { rachelMorrisMet: true } }
    },

    rachel_skeptical: {
        speaker: { name: "Rachel Morris", title: "Board Member (Operations)" },
        text: "\"Individual buy-in is table stakes. Coalition-building is what unlocks execution. I'll need to see that coalition in action.\"",
        choices: [{ text: "\"You will.\"", next: 'office_return', action: 'advance_turn' }],
        consequence: { trust: { rachelMorris: 0 }, relationships: { rachelMorrisMet: true } }
    },

    rachel_negative: {
        speaker: { name: "Rachel Morris", title: "Board Member (Operations)" },
        text: "\"Authority doesn't transform organizations. Coalition and influence do. I'm concerned you haven't learned that yet.\"",
        choices: [{ text: "\"Noted.\"", next: 'office_return', action: 'advance_turn' }],
        consequence: { trust: { rachelMorris: -2 }, relationships: { rachelMorrisMet: true } }
    },

    meet_thomas_anderson: {
        location: 'thomasOffice',
        speaker: { name: "Thomas Anderson", title: "Board Member (Strategy)" },
        text: "Thomas is a former strategy consultant. \"The strategy is sound conceptually. My question is: do you have the informal power network to execute this, or just the formal authority?\"",
        choices: [
            { text: "\"I've built a genuine coalition across Finance, Retail, and Merchandising.\"", next: 'thomas_convinced' },
            { text: "\"I have the executive team's professional commitment to execute.\"", next: 'thomas_skeptical' },
            { text: "\"I have the board's approval and the CEO role. That should be sufficient.\"", next: 'thomas_negative' }
        ]
    },

    thomas_convinced: {
        speaker: { name: "Thomas Anderson", title: "Board Member (Strategy)" },
        text: "\"A genuine coalition—that's the difference between a strategy that gets implemented and one that gets killed by passive resistance. If you've built that, you understand how organizations actually work.\" He extends his hand. \"Count me in.\"",
        choices: [{ text: "\"Thank you, Thomas.\"", next: 'office_return', action: 'advance_turn' }],
        consequence: { trust: { thomasAnderson: 3 }, relationships: { thomasAndersonMet: true } }
    },

    thomas_skeptical: {
        speaker: { name: "Thomas Anderson", title: "Board Member (Strategy)" },
        text: "\"Professional commitment isn't enough. Organizations run on informal power and genuine alignment. Show me you have that.\"",
        choices: [{ text: "\"I will.\"", next: 'office_return', action: 'advance_turn' }],
        consequence: { trust: { thomasAnderson: 0 }, relationships: { thomasAndersonMet: true } }
    },

    thomas_negative: {
        speaker: { name: "Thomas Anderson", title: "Board Member (Strategy)" },
        text: "Thomas looks disappointed. \"If you think formal authority drives transformation, you're going to struggle. I've seen this movie before. It doesn't end well.\"",
        choices: [{ text: "\"I understand.\"", next: 'office_return', action: 'advance_turn' }],
        consequence: { trust: { thomasAnderson: -2 }, relationships: { thomasAndersonMet: true } }
    },

    // OFFICE HUB
    office_return: {
        location: 'office',
        text: "Back in your CEO office. You review where things stand.",
        choices: [{ text: "Continue", next: 'office_hub', action: 'update_available' }]
    },

    office_hub: {
        location: 'office',
        text: "What's your next move?",
        choices: []
    },

    // BOARD MEETINGS
    board_meeting_strong: {
        location: 'jamesOffice',
        speaker: { name: "James Rothwell", title: "Board Chair" },
        text: "You enter the boardroom with Sarah, Marcus, and Elena. The presentation flows seamlessly. They finish each other's points. Rachel and Thomas nod approvingly. James speaks: \"This is exactly what we needed to see. The €40m is approved. Well done.\"",
        choices: [{ text: "\"Thank you.\"", next: 'game_win' }]
    },

    board_meeting_moderate: {
        location: 'jamesOffice',
        speaker: { name: "James Rothwell", title: "Board Chair" },
        text: "The presentation is solid. Sarah backs the numbers confidently. Marcus and Elena are professional but not electric together. The board asks pointed questions. James: \"This is good work. We'll finalize terms, but you have our approval.\"",
        choices: [{ text: "\"Excellent. Thank you.\"", next: 'game_win' }]
    },

    board_meeting_weak: {
        location: 'jamesOffice',
        speaker: { name: "James Rothwell", title: "Board Chair" },
        text: "The presentation is professional, but cracks show. Marcus and Elena give different answers. Sarah hedges on risk. The board members exchange glances. James: \"We need to see this more buttoned up. We'll revisit in two weeks.\"",
        choices: [{ text: "\"Understood.\"", next: 'office_return', action: 'advance_turn' }],
        consequence: { trust: { james: -2, rachelMorris: -1, thomasAnderson: -1 }, flags: { boardMeetingScheduled: false }, politicalCapital: -2 }
    },

    board_meeting_disaster: {
        location: 'jamesOffice',
        speaker: { name: "James Rothwell", title: "Board Chair" },
        text: "The meeting is a disaster. Marcus and Elena contradict each other. Sarah distances herself. The board looks uncomfortable. James cuts it short. \"This organization isn't ready. We're tabling this indefinitely.\"",
        choices: [{ text: "Continue", next: 'game_lose' }]
    },

    // END STATES
    game_win: {
        gameOver: true,
        outcome: 'success',
        title: 'Funding Secured',
        text: function() {
            return "You secured the €40 million in Week " + gameState.turn + ".\n\nThe coalition you built—Sarah, Marcus, and Elena working as genuine partners—convinced the board that the strategy wasn't just viable on paper. It was ready to execute.\n\nYou also built relationships with the board members, understanding their individual perspectives and concerns.\n\nAuthority opened doors. Narrative alignment and coalition-building unlocked the funding.";
        }
    },

    game_lose: {
        gameOver: true,
        outcome: 'failure',
        title: 'Funding Denied',
        text: function() {
            return "The board declined to release the funding.\n\nDespite your formal authority as CEO, the organization's informal power structure never aligned behind the strategy. The board saw the cracks and chose to wait.\n\nIn organizations, authority grants access. Power unlocks decisions.\n\nWeeks elapsed: " + gameState.turn + "/14";
        }
    },

    timeout: {
        gameOver: true,
        outcome: 'failure',
        title: 'Time Expired',
        text: function() {
            return "Fourteen weeks have passed without securing funding.\n\nThe board has lost confidence. The strategy is being shelved.\n\nYou had formal authority but couldn't build the coalition needed to unlock the decision. In complex organizations, timing and sequencing matter as much as the strategy itself.";
        }
    }
};
