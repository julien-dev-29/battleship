/**
 * 
 */
class Ship {
    constructor(length) {
        this.length = length
        this.hits = 0
        this.sunk = false
    }

    /**
     * 
     * @returns 
     */
    hit() {
        return ++this.hits
    }

    /**
     * 
     * @returns 
     */
    isSunk() {
        return this.length <= this.hits
    }
}

export default Ship