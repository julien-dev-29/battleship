/**
 * @class Ship
 */
class Ship {
    constructor(length) {
        this.length = length
        this.hits = 0
    }

    /**
     * Increment the number of hits
     * 
     * @returns 
     */
    hit() {
        ++this.hits
        return this.hits
    }

    /**
     * Return true if the ship is sunk
     * 
     * @returns 
     */
    isSunk() {
        return this.length <= this.hits
    }
}

export default Ship