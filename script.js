let hunger = 50;
let happiness = 50;
let energy = 50;

function updateStats() {
    document.getElementById('hunger').textContent = hunger;
    document.getElementById('happiness').textContent = happiness;
    document.getElementById('energy').textContent = energy;
}

function feedPet() {
    hunger = Math.max(0, hunger - 10);
    happiness += 5;
    updateStats();
}
function playPet() {
    happiness += 10;
    energy = Math.max(0, energy - 10);
    updateStats();
}
function sleepPet() {
    energy += 15;
    hunger += 5;
    updateStats();
}

setInterval(function() {
    hunger += 1;
    energy -= 1;
    happiness -= 1;
    updateStats();
}, 5000); // Stats change every 5 seconds

updateStats();
