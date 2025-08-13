import Gameboard from "../model/gameboard.js";
import Ship from "../model/ship.js";


test('should init(', () => {
    const gameboard = new Gameboard()
    gameboard.init()
    for (let i = 0; i < 10; i++) {
        for (let j = 0; j < 10; j++) {
            expect(gameboard.board[i][j]).toBeNull()
        }
    }
})

test('placeShip() test', () => {
    const gameboard = new Gameboard()
    gameboard.placeShip(4, 0, 0, "v")
    const ship = new Ship(4)
    expect(gameboard.board[0][0]).toEqual(ship)
    expect(gameboard.board[0][1]).toEqual(ship)
    expect(gameboard.board[0][2]).toEqual(ship)
    expect(gameboard.board[0][3]).toEqual(ship)
    expect(gameboard.board[0][4]).toBeNull()
})

test('placeShip() with out of bound coord', () => {
    const gameboard = new Gameboard()
    expect(gameboard.placeShip(4, 11, 11, "v")).toBeFalsy()
})

test('receiveAttack()', () => {
    const gameboard = new Gameboard()
    gameboard.placeShip(4, 0, 0, "v")
    gameboard.receiveAttack(0, 0)
    expect(gameboard.board[0][0].hits).toBe(1)
    gameboard.receiveAttack(0, 1)
    expect(gameboard.board[0][0].hits).toBe(2)
})

test('receiveAttack() with a missed shot', () => {
    const gameboard = new Gameboard()
    gameboard.placeShip(4, 0, 0, "v")

    expect(gameboard.receiveAttack(0, 4)).toBeFalsy()
    expect(gameboard.receiveAttack(0, 5)).toBeFalsy()
    expect(gameboard.receiveAttack(0, 6)).toBeFalsy()
    expect(gameboard.receiveAttack(0, 7)).toBeFalsy()
    expect(gameboard.missedShots).toContainEqual([0, 4])
    expect(gameboard.missedShots).toContainEqual([0, 5])
    expect(gameboard.missedShots).toContainEqual([0, 6])
    expect(gameboard.missedShots).toContainEqual([0, 7])
})