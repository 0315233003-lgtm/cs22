console.log("Script started");

function startExample () {
    let numBoxes = prompt("How many boxes?");
    let numBadges = prompt ("How many badges?");
    let numhours = prompt ("How many hours?");

    let isGold = numBoxes >= 100; || numBoxes >= 50 

    alert("Is gold status: " + isGold);
}

