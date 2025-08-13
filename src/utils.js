const utils = (() => {
    /**
     * 
     * @returns 
     */
    const randomCoord = () => {
        let randomX, randomY, orientation
        orientation = randomOrientation()
        randomX = randomNumber(10)
        randomY = randomNumber(10)
        return { randomX, randomY, orientation }
    }

    /**
     * 
     * @returns 
     */
    const randomOrientation = () => {
        if (randomNumber(2) === 0) {
            return "v"
        } else {
            return "h"
        }
    }

    /**
     * 
     * @param {Number} number 
     * @returns 
     */
    const randomNumber = (number) => {
        return Math.floor(Math.random()) * number
    }
    return { randomCoord }
})()

export default utils
