import Ship from "./ship.js";

test('Ship hit test', () => {
    const ship = new Ship(4)
    expect(ship.hit()).toBe(1)
    expect(ship.hit()).toBe(2)
    expect(ship.isSunk()).toBe(false)
    expect(ship.hit()).not.toBe(4)
    expect(ship.hit()).toBe(4)
    expect(ship.isSunk()).toBe(true)
})