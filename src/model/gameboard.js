import Ship from "./ship.js";
/**
 * 
 */
class Gameboard {
    constructor() {
        this.board = []
        this.ships = []
        this.shots = []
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
        for (let i = 0; i < ship.length; i++) {
            if (orientation === "v") {
                this.board[x][y + i] = ship
            } else {
                this.board[x + i][y] = ship
            }
        }
        return ship
    }

    /**
     * 
     * @param {Number} length 
     * @param {Number} x 
     * @param {Number} y 
     * @param {String} orientation 
     * @returns 
     */
    canPlaceShip(length, x, y, orientation) {
        if (orientation === "v") {
            if (y + length > 10) return false;
            for (let i = 0; i < length; i++) {
                if (this.board[x][y + i] !== null) return false;
            }
        } else {
            if (x + length > 10) return false;
            for (let i = 0; i < length; i++) {
                if (this.board[x + i][y] !== null) return false;
            }
        }
        return true;
    }


    /** 
     * 
     * @param {Number} x 
     * @param {Number} y 
     */
    receiveAttack(x, y) {
        if (this.board[x][y] === "shot" || this.board[x][y] === "missedShot") {
            return false;
        }
        this.shots.push([x, y]);
        const target = this.board[x][y];
        if (target) {
            target.hit();
            this.board[x][y] = "shot";
            return true
        } else {
            this.board[x][y] = "missedShot";
            return true
        }
    }

    /**
     * 
     * @returns 
     */
    areShipsSunk() {
        return this.ships.filter(s => s.isSunk() === false).length > 0 ? false : true
    }
}

export default Gameboard