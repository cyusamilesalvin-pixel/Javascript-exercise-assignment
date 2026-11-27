// Exercise4:Calculate how many weeks Aline needs to save 10,000 FRW using a while loop.
let amountSaved = 0;
let weeks = 0;

while (amountSaved < 10000) {
    amountSaved += 1500;
    weeks++;
}

console.log(`Weeks needed: ${weeks}`);
console.log(`Amount saved: ${amountSaved} FRW`);