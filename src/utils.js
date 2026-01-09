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
     * @param {String} square 
     * @param {HTMLElement} squareElement 
     */
    const addClassList = (square, squareElement) => {
        if (square === "missedShot") {
            squareElement.classList.add('missed')
        }
        if (square === "shot") {
            squareElement.classList.add('attacked')
        }
    }


    /**
     * 
     * @param {Number} number 
     * @returns 
     */
    const randomNumber = (number) => {
        return Math.floor(Math.random() * number)
    }
    return { randomCoord, addClassList }
})()

export default utils
