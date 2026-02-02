// GAME ENGINE
// Main game logic, UI updates, and action processing

function updateUI() {
    document.getElementById('current-turn').textContent = gameState.turn;
    updateLocations();
    updateOrgChart();
    updateBoardChart();
    updateInbox();
    updateNotes();
}

function updateLocations() {
    const locationList = document.getElementById('location-list');
    locationList.innerHTML = '';
    
    for (const [key, loc] of Object.entries(locations)) {
        if (!gameState.availableLocations.includes(key) && key !== 'office') continue;
        
        const div = document.createElement('div');
        div.className = 'location-item';
        if (gameState.currentLocation === key) div.classList.add('active');
        if (loc.locked) div.classList.add('locked');
        
        div.innerHTML = `
            <div class="location-name">${loc.name}</div>
            <div class="location-detail">${loc.detail}</div>
        `;
        
        if (!loc.locked) {
            div.onclick = () => goToLocation(key);
        }
        
        locationList.appendChild(div);
    }
}

function updateOrgChart() {
    const execChart = document.getElementById('exec-chart');
    execChart.innerHTML = '';
    
    const executives = [
        { key: 'sarah', name: 'Sarah Chen', role: 'Chief Financial Officer' },
        { key: 'marcus', name: 'Marcus Webb', role: 'Head of Retail Operations' },
        { key: 'elena', name: 'Elena Kozlov', role: 'Head of Merchandising' }
    ];

    executives.forEach(exec => {
        const div = document.createElement('div');
        div.className = 'org-chart-item executive';
        
        let sentiment = 'neutral';
        if (gameState.trust[exec.key] >= 3) sentiment = 'positive';
        else if (gameState.trust[exec.key] <= -2) sentiment = 'negative';
        
        div.innerHTML = `
            <div class="sentiment-indicator ${sentiment}"></div>
            <div class="org-name">${exec.name}</div>
            <div class="org-role">${exec.role}</div>
        `;
        
        execChart.appendChild(div);
    });
}

function updateBoardChart() {
    const boardChart = document.getElementById('board-chart');
    boardChart.innerHTML = '';
    
    const boardMembers = [
        { key: 'james', name: 'James Rothwell', role: 'Board Chair' },
        { key: 'rachelMorris', name: 'Rachel Morris', role: 'Board Member (Operations)' },
        { key: 'thomasAnderson', name: 'Thomas Anderson', role: 'Board Member (Strategy)' }
    ];

    boardMembers.forEach(member => {
        const div = document.createElement('div');
        div.className = 'org-chart-item board';
        
        let sentiment = 'neutral';
        if (gameState.trust[member.key] >= 2) sentiment = 'positive';
        else if (gameState.trust[member.key] <= -2) sentiment = 'negative';
        
        div.innerHTML = `
            <div class="sentiment-indicator ${sentiment}"></div>
            <div class="org-name">${member.name}</div>
            <div class="org-role">${member.role}</div>
        `;
        
        boardChart.appendChild(div);
    });
}

function updateInbox() {
    const inbox = document.getElementById('inbox');
    inbox.innerHTML = '';
    
    gameState.messages.forEach(msg => {
        const div = document.createElement('div');
        div.className = 'inbox-item';
        div.innerHTML = `
            <div class="inbox-from">${msg.from}</div>
            <div class="inbox-subject">${msg.subject}</div>
            <div class="inbox-preview">${msg.preview}</div>
        `;
        inbox.appendChild(div);
    });
    
    if (gameState.messages.length === 0) {
        inbox.innerHTML = '<div style="color: #666; font-size: 12px;">No new messages</div>';
    }
}

function updateNotes() {
    const notes = document.getElementById('notes');
    notes.innerHTML = '';
    
    gameState.notes.forEach(note => {
        const div = document.createElement('div');
        div.className = 'note-item';
        div.textContent = note;
        notes.appendChild(div);
    });
}

function goToLocation(locationKey) {
    gameState.currentLocation = locationKey;
    const loc = locations[locationKey];
    if (loc.scene) {
        drawScene(loc.scene);
    }
    updateUI();
}

function showScene(sceneKey) {
    const scene = dialogueTree[sceneKey];
    if (!scene) return;

    if (scene.gameOver) {
        endGame(scene.outcome, scene.title, scene.text);
        return;
    }

    gameState.currentScene = sceneKey;

    if (scene.location) {
        gameState.currentLocation = scene.location;
        const loc = locations[scene.location];
        document.getElementById('scene-title').textContent = loc.name;
        drawScene(loc.scene);
    }

    const plate = document.getElementById('character-plate');
    if (scene.speaker) {
        plate.style.display = 'block';
        document.getElementById('char-name').textContent = scene.speaker.name;
        document.getElementById('char-title').textContent = scene.speaker.title;
    } else {
        plate.style.display = 'none';
    }

    document.getElementById('dialogue-text').textContent = typeof scene.text === 'function' ? scene.text() : scene.text;

    const choicesDiv = document.getElementById('dialogue-choices');
    choicesDiv.innerHTML = '';

    // Randomize choice order (except for certain scenes that should stay in order)
    const shouldRandomize = !['intro', 'office_start', 'office_hub', 'game_win', 'game_lose', 'timeout'].includes(sceneKey);
    const choices = shouldRandomize ? shuffleArray([...scene.choices]) : scene.choices;

    choices.forEach(choice => {
        const btn = document.createElement('button');
        btn.className = 'choice-btn';
        btn.textContent = choice.text;
        btn.onclick = () => handleChoice(choice);
        choicesDiv.appendChild(btn);
    });

    updateUI();
}

// Fisher-Yates shuffle algorithm for randomizing choices
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function handleChoice(choice) {
    if (choice.action) executeAction(choice.action);
    
    const scene = dialogueTree[gameState.currentScene];
    if (scene.consequence) applyConsequence(scene.consequence);

    if (choice.next) showScene(choice.next);
}

function executeAction(action) {
    switch(action) {
        case 'advance_turn':
            gameState.turn++;
            if (gameState.turn > 14) showScene('timeout');
            break;
        case 'travel_sarah':
            gameState.currentLocation = 'sarahOffice';
            gameState.sequencing.push('sarah');
            break;
        case 'travel_marcus':
            gameState.currentLocation = 'marcusOffice';
            gameState.sequencing.push('marcus');
            break;
        case 'travel_elena':
            gameState.currentLocation = 'elenaOffice';
            gameState.sequencing.push('elena');
            break;
        case 'think':
            break;
        case 'set_risk_opportunity':
            gameState.narrative.riskFraming = 'opportunity';
            break;
        case 'set_risk_mitigation':
            gameState.narrative.riskFraming = 'mitigation';
            break;
        case 'set_risk_authority':
            gameState.narrative.riskFraming = 'authority';
            break;
        case 'set_cash_partnership':
            gameState.narrative.cashConfidence = 'partnership';
            break;
        case 'set_cash_data':
            gameState.narrative.cashConfidence = 'data';
            break;
        case 'set_cash_directive':
            gameState.narrative.cashConfidence = 'directive';
            break;
        case 'set_inventory_creative':
            gameState.narrative.inventoryFear = 'creative';
            break;
        case 'set_inventory_financial':
            gameState.narrative.inventoryFear = 'financial';
            break;
        case 'set_inventory_mandate':
            gameState.narrative.inventoryFear = 'mandate';
            break;
        case 'sarah_trust_plus':
            gameState.trust.sarah += 2;
            break;
        case 'sarah_trust_neutral':
            break;
        case 'sarah_trust_minus':
            gameState.trust.sarah -= 1;
            break;
        case 'marcus_trust_plus':
            gameState.trust.marcus += 2;
            break;
        case 'marcus_trust_neutral':
            break;
        case 'marcus_trust_minus':
            gameState.trust.marcus -= 1;
            break;
        case 'elena_trust_plus':
            gameState.trust.elena += 2;
            break;
        case 'elena_trust_neutral':
            break;
        case 'elena_trust_minus':
            gameState.trust.elena -= 1;
            break;
        case 'repair_sarah_success':
            break;
        case 'repair_sarah_partial':
            break;
        case 'repair_sarah_fail':
            break;
        case 'repair_marcus_success':
            break;
        case 'repair_marcus_partial':
            break;
        case 'repair_marcus_fail':
            break;
        case 'repair_elena_success':
            break;
        case 'repair_elena_partial':
            break;
        case 'repair_elena_fail':
            break;
        case 'unlock_dinner':
            if (!gameState.availableLocations.includes('restaurant')) {
                gameState.availableLocations.push('restaurant');
                locations.restaurant.locked = false;
                gameState.messages.push({
                    from: 'Your Assistant',
                    subject: 'Dinner Reservation',
                    preview: 'The Albright, tomorrow 7pm. Marcus and Elena both confirmed.'
                });
            }
            break;
        case 'unlock_dinner_check':
            if (gameState.relationships.marcusMeeting && gameState.relationships.elenaMeeting) {
                if (!gameState.availableLocations.includes('restaurant')) {
                    gameState.availableLocations.push('restaurant');
                    locations.restaurant.locked = false;
                    gameState.messages.push({
                        from: 'Your Assistant',
                        subject: 'Dinner Reservation',
                        preview: 'The Albright, tomorrow 7pm. Marcus and Elena both confirmed.'
                    });
                }
            }
            break;
        case 'coalition_success':
            gameState.relationships.allThreeAligned = true;
            gameState.notes.push('Marcus and Elena genuinely aligned. Shared accountability model established.');
            break;
        case 'coalition_partial':
            gameState.notes.push('Marcus and Elena willing to collaborate, but deeper trust still building.');
            break;
        case 'update_available':
            updateAvailableActions();
            break;
        case 'schedule_board':
            gameState.flags.boardMeetingScheduled = true;
            locations.jamesOffice.locked = false;
            gameState.availableLocations.push('jamesOffice');
            gameState.messages.push({
                from: 'James Rothwell',
                subject: 'Board Meeting Scheduled',
                preview: 'Next Monday. Come prepared with your team.'
            });
            break;
    }
}

function applyConsequence(consequence) {
    if (consequence.trust) {
        for (const [person, amount] of Object.entries(consequence.trust)) {
            gameState.trust[person] = (gameState.trust[person] || 0) + amount;
        }
    }
    if (consequence.narrative) {
        for (const [key, value] of Object.entries(consequence.narrative)) {
            gameState.narrative[key] = value;
        }
    }
    if (consequence.relationships) {
        for (const [key, value] of Object.entries(consequence.relationships)) {
            gameState.relationships[key] = value;
        }
    }
    if (consequence.politicalCapital !== undefined) {
        gameState.politicalCapital += consequence.politicalCapital;
    }
    if (consequence.flags) {
        for (const [key, value] of Object.entries(consequence.flags)) {
            gameState.flags[key] = value;
        }
    }
    if (consequence.notes) {
        consequence.notes.forEach(note => {
            if (!gameState.notes.includes(note)) {
                gameState.notes.push(note);
            }
        });
    }
}

function updateAvailableActions() {
    const scene = dialogueTree.office_hub;
    scene.choices = [];

    // Collect different types of actions
    const normalMeetings = [];
    const repairMeetings = [];
    const specialActions = [];
    const boardMeetings = [];

    // Normal meetings (if not damaged and not already met)
    if (gameState.trust.sarah > -2 && !gameState.relationships.sarahMeeting) {
        normalMeetings.push({ text: "Visit Sarah (CFO)", next: 'go_sarah', action: 'travel_sarah' });
    }
    if (gameState.trust.marcus > -2 && !gameState.relationships.marcusMeeting) {
        normalMeetings.push({ text: "Visit Marcus (Retail)", next: 'go_marcus', action: 'travel_marcus' });
    }
    if (gameState.trust.elena > -2 && !gameState.relationships.elenaMeeting) {
        normalMeetings.push({ text: "Visit Elena (Merchandising)", next: 'go_elena', action: 'travel_elena' });
    }

    // Repair damaged relationships (REDEMPTION PATH with visible framework)
    if (gameState.relationships.sarahDamaged && !gameState.relationships.sarahRepaired) {
        repairMeetings.push({ text: "🔧 Attempt to rebuild trust with Sarah (Logic • Empathy • Authenticity)", next: 'repair_sarah', action: 'travel_sarah' });
    }
    if (gameState.relationships.marcusDamaged && !gameState.relationships.marcusRepaired) {
        repairMeetings.push({ text: "🔧 Attempt to rebuild trust with Marcus (Logic • Empathy • Authenticity)", next: 'repair_marcus', action: 'travel_marcus' });
    }
    if (gameState.relationships.elenaDamaged && !gameState.relationships.elenaRepaired) {
        repairMeetings.push({ text: "🔧 Attempt to rebuild trust with Elena (Logic • Empathy • Authenticity)", next: 'repair_elena', action: 'travel_elena' });
    }

    // Special actions
    if (gameState.availableLocations.includes('restaurant') && !gameState.relationships.allThreeAligned) {
        specialActions.push({ text: "Attend dinner with Marcus and Elena", next: 'dinner_intro', action: 'advance_turn' });
    }

    if (canPrepareWithSarah() && !gameState.relationships.sarahBoardPrepped) {
        specialActions.push({ text: "Meet with Sarah to align on board presentation", next: 'sarah_board_prep', action: 'advance_turn' });
    }

    // Board member meetings (available from start - more realistic)
    if (!gameState.relationships.rachelMorrisMet) {
        boardMeetings.push({ text: "Meet with Rachel Morris (Board Member - Operations)", next: 'meet_rachel_morris', action: 'advance_turn' });
    }
    if (!gameState.relationships.thomasAndersonMet) {
        boardMeetings.push({ text: "Meet with Thomas Anderson (Board Member - Strategy)", next: 'meet_thomas_anderson', action: 'advance_turn' });
    }

    // Randomize within each category
    shuffleArray(normalMeetings).forEach(choice => scene.choices.push(choice));
    shuffleArray(repairMeetings).forEach(choice => scene.choices.push(choice));
    shuffleArray(specialActions).forEach(choice => scene.choices.push(choice));
    shuffleArray(boardMeetings).forEach(choice => scene.choices.push(choice));

    // Final board meeting (always near top if available)
    if (gameState.flags.boardMeetingScheduled) {
        scene.choices.unshift({ text: "⭐ Attend the board meeting", next: determineBoardOutcome(), action: 'advance_turn' });
    }

    // Schedule board meeting (always near top if available)
    if (canScheduleBoardMeeting()) {
        scene.choices.unshift({ text: "Request board meeting to present funding proposal", next: 'prepare_board_meeting', action: 'schedule_board' });
    }

    // Wait option always at the bottom
    scene.choices.push({ text: "Wait and see what develops", next: 'office_return', action: 'advance_turn' });

    showScene('office_hub');
}

function canPrepareWithSarah() {
    return gameState.relationships.sarahMeeting && 
           gameState.relationships.marcusMeeting && 
           gameState.relationships.elenaMeeting &&
           (gameState.relationships.allThreeAligned || gameState.trust.marcus >= 1 || gameState.trust.elena >= 1);
}

function canScheduleBoardMeeting() {
    return gameState.relationships.sarahMeeting && 
           gameState.relationships.marcusMeeting && 
           gameState.relationships.elenaMeeting &&
           !gameState.flags.boardMeetingScheduled;
}

function determineBoardOutcome() {
    let alignment = 0;

    alignment += gameState.trust.sarah;
    alignment += gameState.trust.marcus;
    alignment += gameState.trust.elena;
    alignment += gameState.trust.james;
    alignment += gameState.trust.rachelMorris;
    alignment += gameState.trust.thomasAnderson;

    if (gameState.relationships.allThreeAligned) alignment += 5;
    if (gameState.relationships.sarahBoardPrepped) alignment += 2;

    const narrativeConsistent = (
        (gameState.narrative.riskFraming === 'opportunity' || gameState.narrative.riskFraming === 'mitigation') &&
        (gameState.narrative.cashConfidence === 'partnership') &&
        (gameState.narrative.inventoryFear === 'creative')
    );

    if (narrativeConsistent) alignment += 3;
    alignment += gameState.politicalCapital;

    if (alignment >= 20) return 'board_meeting_strong';
    else if (alignment >= 12) return 'board_meeting_moderate';
    else if (alignment >= 5) return 'board_meeting_weak';
    else return 'board_meeting_disaster';
}

function endGame(outcome, title, textOrFunction) {
    gameState.flags.gameOver = true;
    
    // Calculate final score
    const finalScore = calculateFinalScore();
    
    const gameOver = document.getElementById('game-over');
    const gameOverTitle = document.getElementById('game-over-title');
    const gameOverText = document.getElementById('game-over-text');

    gameOverTitle.textContent = title;
    gameOverTitle.className = 'game-over-title ' + outcome;
    
    // Handle text as function or string
    let text = typeof textOrFunction === 'function' ? textOrFunction() : textOrFunction;
    
    // Add score to the end
    if (outcome === 'success') {
        text += "\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━\n";
        text += "FINAL SCORE: " + finalScore.total + "/100\n\n";
        text += "Speed Bonus: " + finalScore.speed + " pts\n";
        text += "Coalition Quality: " + finalScore.coalition + " pts\n";
        text += "Board Relationships: " + finalScore.board + " pts\n";
        text += "Narrative Consistency: " + finalScore.narrative + " pts\n";
        text += "Political Capital: " + finalScore.political + " pts\n";
        text += "\n" + getFinalRating(finalScore.total);
    }
    
    gameOverText.textContent = text;
    gameOver.style.display = 'flex';
}

function calculateFinalScore() {
    let score = {
        speed: 0,
        coalition: 0,
        board: 0,
        narrative: 0,
        political: 0,
        total: 0
    };
    
    // Speed bonus (max 25 points) - faster is better
    if (gameState.turn <= 8) score.speed = 25;
    else if (gameState.turn <= 10) score.speed = 20;
    else if (gameState.turn <= 12) score.speed = 15;
    else if (gameState.turn <= 14) score.speed = 10;
    
    // Coalition quality (max 30 points)
    if (gameState.relationships.allThreeAligned) score.coalition += 15;
    score.coalition += Math.max(0, Math.min(15, 
        (gameState.trust.sarah + gameState.trust.marcus + gameState.trust.elena) * 1.5
    ));
    
    // Board relationships (max 25 points)
    const boardTotal = gameState.trust.james + gameState.trust.rachelMorris + 
                       gameState.trust.thomasAnderson;
    score.board = Math.max(0, Math.min(25, boardTotal * 2.5));
    
    // Narrative consistency (max 15 points)
    if (gameState.narrative.riskFraming === 'opportunity' || 
        gameState.narrative.riskFraming === 'mitigation') score.narrative += 5;
    if (gameState.narrative.cashConfidence === 'partnership') score.narrative += 5;
    if (gameState.narrative.inventoryFear === 'creative') score.narrative += 5;
    
    // Political capital (max 5 points)
    score.political = Math.max(0, Math.min(5, gameState.politicalCapital));
    
    score.total = Math.round(score.speed + score.coalition + score.board + 
                             score.narrative + score.political);
    
    return score;
}

function getFinalRating(score) {
    if (score >= 90) return "★★★★★ MASTERFUL - You understand organizational power dynamics at the highest level.";
    if (score >= 75) return "★★★★☆ EXCELLENT - Strong coalition-building and strategic execution.";
    if (score >= 60) return "★★★☆☆ GOOD - You secured funding but with room for improvement.";
    if (score >= 45) return "★★☆☆☆ ADEQUATE - Funding secured but inefficiently. Try building stronger coalitions.";
    return "★☆☆☆☆ MARGINAL - You barely made it. Focus on genuine alignment over authority.";
}

function initGame() {
    updateUI();
    drawScene('ceo_office');
    showScene('intro');
}

window.addEventListener('load', initGame);
window.addEventListener('resize', () => {
    const loc = locations[gameState.currentLocation];
    if (loc && loc.scene) {
        drawScene(loc.scene);
    }
});
