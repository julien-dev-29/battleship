import Ship from "../ship/ship.js";
import Square from "./square.js";
/**
 * 
 */
class Gameboard {
    constructor() {
        this.board = []
        this.ships = []
        this.init()
    }

    /**
     * 
     */
    init() {
        for (let i = 0; i < 10; i++) {
            const row = []
            for (let j = 0; j < 10; j++) {
                row.push(new Square(i, j))
            }
            this.board.push(row)
        }
    }

    placeShip(type, x, y, orientation) {
        switch (type) {
            case "carrier":
                const carrier = new Ship(5, "carrier")
                this.ships.push(carrier)
                return this.#placeOnBoard(carrier, x, y, orientation)
            case "battleship":
                const battleship = new Ship(4, "battleship")
                this.ships.push(battleship)
                return this.#placeOnBoard(battleship, x, y, orientation)
            case "cruiser":
                const cruiser = new Ship(3, "cruiser")
                this.ships.push(cruiser)
                return this.#placeOnBoard(cruiser, x, y, orientation)
            case "submarine":
                const submarine = new Ship(3, "submarine")
                this.ships.push(submarine)
                return this.#placeOnBoard(submarine, x, y, orientation)
            case "destroyer":
                const destroyer = new Ship(2, "destroyer")
                this.ships.push(destroyer)
                return this.#placeOnBoard(destroyer, x, y, orientation)
            default:
                break;
        }
    }

    /**
     * 
     * @param {Number} x 
     * @param {Number} y 
     */
    receiveAttack(x, y) {
        let square = this.board[x][y]
        if (square.hit === true || square.missedAttack === true) {
            throw new Error("Already attack")
        }
        if (square.ship) {
            square.ship.hit()
            square.attacked = true
        } else {
            square.missedAttack = true
        }
    }

    /**
     * 
     * @param {Ship} ship 
     * @param {String} orientation 
     * @returns 
     */
    #placeOnBoard(ship, x, y, orientation) {
        if ((x < 0 || x >= 10) || (y < 0 || y >= 10)) {
            throw new Error("Bad coordinates")
        }
        if (((y + ship.length) > 10 && orientation === "v")
            ||
            ((x + ship.length) > 10 && orientation === "h")) {
            throw new Error("Bad coordinates")
        }
        for (let i = 0; i < ship.length; i++) {
            if (orientation === "v") {
                let square = this.board[x][y + i]
                if (square.ship) {
                    throw new Error("Already a ship error")
                } else {
                    square.ship = ship
                }
            } else {
                let square = this.board[x + i][y]
                if (square.ship) {
                    throw new Error("Already a ship error")
                } else {
                    square.ship = ship
                }
            }
        }
    }

    /**
     * 
     * @returns 
     */
    areShipsSunk() {
        return this.ships.filter(s => s.sunk === false).length > 0 ? false : true
    }
}

export default Gameboard