// Pages whose loading screen has already played during this visit.
// Home, Work, About and Contact show theirs only the first time they are
// opened; project pages show theirs every time. Refreshing the site resets it.
const introSeen = new Set();

export default introSeen;
