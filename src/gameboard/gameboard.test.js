import Gameboard from "./gameboard.js";

test('Gameboard test placeShip with vertical orientation', () => {
    const gameboard = new Gameboard()
    gameboard.placeShip('carrier', 0, 0, "v")
    expect(gameboard.board[0][0].ship).toEqual({ "hits": 0, "length": 5, "sunk": false, "type": "carrier" })
    expect(gameboard.board[0][1].ship).toEqual({ "hits": 0, "length": 5, "sunk": false, "type": "carrier" })
    expect(gameboard.board[0][2].ship).toEqual({ "hits": 0, "length": 5, "sunk": false, "type": "carrier" })
    expect(gameboard.board[0][3].ship).toEqual({ "hits": 0, "length": 5, "sunk": false, "type": "carrier" })
    expect(gameboard.board[0][4].ship).toEqual({ "hits": 0, "length": 5, "sunk": false, "type": "carrier" })
    expect(gameboard.board[0][5].ship).not.toEqual({ "hits": 0, "length": 5, "sunk": false, "type": "carrier" })
})

test('Gameboard test placeShip with horizontal orientation', () => {
    const gameboard = new Gameboard()
    gameboard.placeShip('carrier', 0, 0, "h")
    expect(gameboard.board[0][0].ship).toEqual({ "hits": 0, "length": 5, "sunk": false, "type": "carrier" })
    expect(gameboard.board[1][0].ship).toEqual({ "hits": 0, "length": 5, "sunk": false, "type": "carrier" })
    expect(gameboard.board[2][0].ship).toEqual({ "hits": 0, "length": 5, "sunk": false, "type": "carrier" })
    expect(gameboard.board[3][0].ship).toEqual({ "hits": 0, "length": 5, "sunk": false, "type": "carrier" })
    expect(gameboard.board[4][0].ship).toEqual({ "hits": 0, "length": 5, "sunk": false, "type": "carrier" })
    expect(gameboard.board[5][0].ship).not.toEqual({ "hits": 0, "length": 5, "sunk": false, "type": "carrier" })
})

test('Test place a ship if already a ship horizontal', () => {
    const gameboard = new Gameboard()
    gameboard.placeShip('carrier', 0, 0, "h")
    expect(() => gameboard.placeShip('carrier', 0, 0, "h")).toThrow("Already a ship error")
})

test('Test place a ship if already a ship vertical', () => {
    const gameboard = new Gameboard()
    gameboard.placeShip('carrier', 0, 0, "v")
    expect(() => gameboard.placeShip('carrier', 0, 0, "v")).toThrow("Already a ship error")
})

test('Place a ship out of gameboard', () => {
    const gameboard = new Gameboard()
    expect(() => gameboard.placeShip('carrier', 0, 9, "v")).toThrow("Bad coordinates")
    expect(gameboard.board[0][9].ship).toBeNull()
    expect(() => gameboard.placeShip('carrier', 10, 0, "v")).toThrow("Bad coordinates")
})

test('Test a hit', () => {
    const gameboard = new Gameboard()
    gameboard.placeShip('carrier', 0, 0, "v")
    gameboard.placeShip('battleship', 1, 0, "v")
    gameboard.placeShip('cruiser', 2, 5, "h")
    gameboard.placeShip('submarine', 3, 0, "v")
    gameboard.placeShip('destroyer', 4, 6, "h")
    gameboard.receiveAttack(0, 0)
    expect(gameboard.board[0][0].ship.hits).toBe(1)

})

test('Missed attack track', () => {
    const gameboard = new Gameboard()
    gameboard.receiveAttack(0, 0)
    expect(gameboard.board[0][0].missedAttack).toBeTruthy();
    for (let i = 0; i < 10; i++) {
        console.log(gameboard.board[i]);
    }
})

test('All Report if all ship or not have been sunk, test truthy', () => {
    const gameboard = new Gameboard()
    gameboard.placeShip('carrier', 0, 0, "v")
    gameboard.placeShip('battleship', 1, 0, "v")
    gameboard.placeShip('cruiser', 2, 5, "h")
    gameboard.placeShip('submarine', 3, 0, "v")
    gameboard.placeShip('destroyer', 4, 6, "h")
    gameboard.ships.forEach(s => {
        s.sunk = true
    })
    expect(gameboard.areShipsSunk()).toBeTruthy()
})

test('All Report if all ship or not have been sunk, test falsy', () => {
    const gameboard = new Gameboard()
    gameboard.placeShip('carrier', 0, 0, "v")
    gameboard.placeShip('battleship', 1, 0, "v")
    gameboard.placeShip('cruiser', 2, 5, "h")
    gameboard.placeShip('submarine', 3, 0, "v")
    gameboard.placeShip('destroyer', 4, 6, "h")
    expect(gameboard.areShipsSunk()).not.toBeTruthy()
    for (let i = 0; i < 10; i++) {
        console.log(gameboard.board[i]);
    }
})