import Ship from "./ship.js";
/**
 * 
 */
class Gameboard {
    constructor() {
        this.board = []
        this.ships = []
        this.missedShots = []
        this.init()
    }

    /**
     * 
     */
    init() {
        for (let i = 0; i < 10; i++) {
            const row = []
            for (let j = 0; j < 10; j++) {
                row.push(null)
            }
            this.board.push(row)
        }
    }

    /**
     * 
     * @param {Number} number 
     * @param {Number} x 
     * @param {Number} y 
     * @param {String} orientation 
     * @returns 
     */
    placeShip(number, x, y, orientation) {
        const ship = new Ship(number)
        this.ships.push(ship)
        if (this.#validateCoord(x, y, orientation)) {
            for (let i = 0; i < ship.length; i++) {
                if (orientation === "v") {
                    this.board[x][y + i] = ship
                } else {
                    this.board[x + i][y] = ship
                }
            }
            return ship
        } else {
            return false
        }
    }

    /** 
     * 
     * @param {Number} x 
     * @param {Number} y 
     */
    receiveAttack(x, y) {
        if (this.board[x][y] !== null) {
            this.board[x][y].hit()
        } else {
            this.missedShots.push([x, y])
        }
    }

    /**
     * 
     * @returns 
     */
    areShipsSunk() {
        return this.ships.filter(s => s.isSunk() === false).length > 0 ? false : true
    }

    #validateCoord(ship, x, y, orientation) {
        if ((x < 0 || x >= 10) || (y < 0 || y >= 10)) {
            return false
        }
        if (((y + ship.length) > 10 && orientation === "v")
            ||
            ((x + ship.length) > 10 && orientation === "h")) {
            return false
        }
        return true
    }
}

export default Gameboard