const res = await fetch("https://deckofcardsapi.com/api/deck/new/shuffle/?deck_count=1");
const data = await res.json();
const deck_id = data.deck_id;

const draw_card  = async (deck_id) => {
    const draw_res = await fetch(`https://deckofcardsapi.com/api/deck/${deck_id}/draw/?count=1`);
    const draw_data = await draw_res.json();
    return draw_data.cards;
}

const redCards = []

async function getRedCards() {
    while (redCards.length < 10) {
        const card = await draw_card(deck_id);
        console.log(card, Array.isArray(card))
        if (card[0].suit === "HEARTS" || card[0].suit === "DIAMONDS") {
            redCards.push(card);
        }
    }
}

await getRedCards();
console.log(redCards, "Red Cards Total: ", redCards.length)
