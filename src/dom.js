import Gameboard from "./model/gameboard.js"
import Player from "./model/player.js"
import utils from "./utils.js"

/**
 * DOM module
 * Screen rendering and events handling
 */
const DOM = (() => {

    const messageBoard = document.querySelector('.message')
    const playerBoard = document.querySelector(".board-player")
    let isGamePlaying = false
    const startButton = document.querySelector('#startButton')
    const resetButton = document.querySelector('#resetButton')
    const randomizeButton = document.querySelector('#randomizeButton')
    
    /**
     * Render the player gameboard
     * 
     * @param {Gameboard} gameboard 
     * @param {String} player 
     */
    const renderPlayerGameboard = (/** @type {Gameboard}*/gameboard) => {
        playerBoard.replaceChildren()
        gameboard.board.forEach(row => {
            const rowElement = document.createElement('div')
            row.forEach(square => {
                rowElement.append(createSquareElement(square))
            })
            playerBoard.append(rowElement)
        })
    }

    /**
     * Render the enemy gameboard
     * 
     * @param {Gameboard} enemyGameboard 
     * @param {Gameboard} playerGameboard 
     */
    const renderEnemyGameboard = (/** @type {Gameboard}*/enemyGameboard, /** @type {Gameboard}*/playerGameboard) => {
        const enemyBoardElmt = document.querySelector(".board-enemy")
        enemyBoardElmt.replaceChildren()
        enemyGameboard.board.forEach(row => {
            const rowElement = document.createElement('div')
            row.forEach(square => {
                const squareElement = createSquareElement(square)
                if (square.attacked) squareElement.classList.add('attacked')
                squareElement.dataset['missedAttack'] = square.missedAttack
                if (square.missedAttack) squareElement.classList.add('missed')
                squareElement.addEventListener('click', (e) => {
                    if (isGamePlaying) {
                        try {
                            const x = e.target.dataset['x']
                            const y = e.target.dataset['y']
                            const result = enemyGameboard.receiveAttack(x, y)
                            const messageElmt = document.createElement('p')
                            if (enemyGameboard.areShipsSunk()) {
                                isGamePlaying = false
                                messageElmt.textContent = "Vous avez gagné!"
                            } else {
                                const date = new Date()
                                messageElmt.textContent = `${date.getHours()}:${date.getMinutes()}:${date.getSeconds()} =>
                        Vous avez joué en ${x}, ${y}. ${result}`
                            }
                            messageBoard.prepend(messageElmt)
                        } catch (error) {
                            return alert(error.message)
                        }
                        renderEnemyGameboard(enemyGameboard, playerGameboard)
                        if (isGamePlaying) {
                            const { randomX, randomY } = utils.randomCoord()
                            try {
                                const result = playerGameboard.receiveAttack(randomX, randomY)
                                const messageElmt = document.createElement('p')
                                const date = new Date()
                                messageElmt.textContent = `${date.getHours()}:${date.getMinutes()}:${date.getSeconds()} =>
                        L'ordinateur a joué en ${randomX}, ${randomY}. ${result}`
                                messageBoard.prepend(messageElmt)
                            } catch (error) {
                                alert(error.message)
                            }
                            renderPlayerGameboard(playerGameboard)
                        }
                    }
                })
                rowElement.append(squareElement)
            })
            enemyBoardElmt.append(rowElement)
        })
    }

    /**
     * 
     * @param {Square} square 
     * @returns 
     */
    const createSquareElement = (square) => {
        const squareElement = document.createElement('div')
        squareElement.classList.add('square')
        squareElement.dataset['ship'] = square.ship
        squareElement.dataset['attacked'] = square.attacked
        squareElement.dataset['missedAttack'] = square.missedAttack
        addClasses(square, squareElement)
        squareElement.dataset['x'] = square.x
        squareElement.dataset['y'] = square.y
        return squareElement
    }

    const addClasses = (square, squareElement) => {
        if (square.ship) squareElement.classList.add('ship')
        if (square.attacked) squareElement.classList.add('attacked')
        if (square.missedAttack) squareElement.classList.add('missed')
    }

    const initBoards = () => {
        messageBoard.replaceChildren()
        const player = new Player()
        // player.gameboard.placeShip('carrier', 0, 0, "v")
        // player.gameboard.placeShip('battleship', 2, 0, "v")
        // player.gameboard.placeShip('cruiser', 2, 5, "h")
        // player.gameboard.placeShip('submarine', 7, 0, "h")
        // player.gameboard.placeShip('destroyer', 4, 7, "h")

        const enemy = new Player()
        // enemy.gameboard.placeShip('carrier', 1, 1, "v")
        // enemy.gameboard.placeShip('battleship', 3, 0, "v")
        // enemy.gameboard.placeShip('cruiser', 2, 5, "h")
        // enemy.gameboard.placeShip('submarine', 7, 0, "h")
        // enemy.gameboard.placeShip('destroyer', 5, 7, "h")
        renderEnemyGameboard(enemy.gameboard, player.gameboard)
        renderPlayerGameboard(player.gameboard)
    }

    const randomPlaceShip = () => {

    }
    randomizeButton.addEventListener('click', randomPlaceShip)

    return { renderPlayerGameboard, renderEnemyGameboard, initBoards }
})()

export default DOM