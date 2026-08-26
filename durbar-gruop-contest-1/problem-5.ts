
// problem-5

function calculateRemainingMoney(
    totalMoney: number,
    cakeCost: number,
    donutCost: number
): number {
    let remainingMoney = totalMoney - cakeCost;

    if (remainingMoney < 0) {
        return remainingMoney;
    }

    const donuts = Math.floor(remainingMoney / donutCost);

    return remainingMoney - (donuts * donutCost);
}