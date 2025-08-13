import utils from "../utils.js";

test('Coordinates are between 0 and 9', () => {
    const { randomX, randomY } = utils.randomCoord()
    expect(randomX).toBeGreaterThanOrEqual(0)
    expect(randomX).toBeLessThanOrEqual(9)
    expect(randomY).toBeGreaterThanOrEqual(0)
    expect(randomY).toBeLessThanOrEqual(9)
})