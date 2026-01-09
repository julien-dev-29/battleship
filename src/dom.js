import Gameboard from "./model/gameboard.js"
import Player from "./model/player.js"
import Ship from "./model/ship.js"
import utils from "./utils.js"

/**
 * DOM module
 * Screen rendering and events handling
 */
const DOM = (() => {
    const messageBoard = document.querySelector('.message')
    const playerBoard = document.querySelector(".board-player")
    const enemyBoard = document.querySelector(".board-enemy")
    let isGamePlaying = false
    const startButton = document.querySelector('#startButton')
    const resetButton = document.querySelector('#resetButton')
    const randomizeButton = document.querySelector('#randomizeButton')

    /**
     * 
     * @param {Gameboard} gameboard 
     */
    const renderPlayerGameboard = (gameboard) => {
        playerBoard.replaceChildren()
        gameboard.board.forEach((row) => {
            row.forEach((square) => {
                const squareElement = document.createElement('div')
                squareElement.classList.add('square')
                utils.addClassList(square, squareElement)
                if (square instanceof Ship) squareElement.classList.add('ship')
                playerBoard.append(squareElement)
            })
        });
    }

    /**
     * 
     * @param {Gameboard} enemyGameboard 
     * @param {Gameboard} playerGameboard 
     */
    const renderEnemyGameboard = (enemyGameboard, /** @type {Gameboard}*/playerGameboard) => {
        enemyBoard.replaceChildren()
        enemyGameboard.board.forEach((row, x) => {
            row.forEach((square, y) => {
                const squareElement = document.createElement('div')
                squareElement.classList.add('square')
                squareElement.dataset['x'] = x
                squareElement.dataset['y'] = y
                utils.addClassList(square, squareElement)
                squareElement.addEventListener('click', (e) => {
                    if (isGamePlaying) {
                        let xCoord = e.target.dataset['x']
                        let yCoord = e.target.dataset['y']
                        if (enemyGameboard.receiveAttack(xCoord, yCoord)) {
                            renderEnemyGameboard(enemyGameboard, playerGameboard)
                            if (checkWinner(enemyGameboard, "Vous avez gagné!!!")) return
                            displayMessage(enemyGameboard, xCoord, yCoord, "Vous avez joué")
                            let randomX, randomY;
                            do {
                                const coord = utils.randomCoord();
                                randomX = coord.randomX;
                                randomY = coord.randomY;
                            } while (containCoord(playerGameboard.shots, [randomX, randomY]));
                            playerGameboard.receiveAttack(randomX, randomY)
                            renderPlayerGameboard(playerGameboard)
                            if (checkWinner(playerGameboard, "Vous avez perdu!")) return
                            displayMessage(playerGameboard, xCoord, yCoord, "L'ordinateur a joué")
                        }
                    }
                })
                enemyBoard.append(squareElement)
            })
        });
    }

    /**
     * 
     * @param {Array} array 
     * @param {Array} coord 
     * @returns 
     */
    const containCoord = (array, coord) => {
        return array.some(i => i[0] === coord[0] && i[1] === coord[1])
    }

    /**
     * 
     * @param {Gameboard} board 
     * @param {Number} x 
     * @param {Number} y 
     * @param {String} message 
     */
    const displayMessage = (board, x, y, message) => {
        let shotMessage = `${message} en ${x}, ${y}`
        if (board.board[x][y] === "shot") {
            shotMessage += ". Touché"
        } else {
            shotMessage += ". Raté"
        }
        let messageElement = document.createElement('p')
        messageElement.textContent = shotMessage
        messageBoard.prepend(messageElement)
    }

    /**
     * 
     * @param {Gameboard} gameboard 
     * @param {String} message 
     * @returns 
     */
    const checkWinner = (gameboard, message) => {
        if (gameboard.areShipsSunk()) {
            console.log("yolo" + gameboard.areShipsSunk());
            const winMessage = document.createElement('p')
            winMessage.style.fontSize = "24px"
            winMessage.textContent = message
            messageBoard.prepend(winMessage)
            isGamePlaying = false
            return true
        } return false
    }

    /**
     * 
     */
    const initBoards = () => {
        isGamePlaying = false
        messageBoard.replaceChildren()
        randomPlaceShip()
    }

    /**
     * 
     */
    const randomPlaceShip = () => {
        let player = new Player()
        let enemy = new Player()
        const shipsSizes = [5, 4, 3, 3, 2]
        const placeForBoard = (/**@type {Gameboard} */ gameboard) => {
            shipsSizes.forEach(size => {
                let placed = false
                while (!placed) {
                    const { randomX, randomY, orientation } = utils.randomCoord()
                    if (gameboard.canPlaceShip(size, randomX, randomY, orientation)) {
                        gameboard.placeShip(size, randomX, randomY, orientation)
                        placed = true
                    }
                }
            })
        }
        placeForBoard(player.gameboard)
        placeForBoard(enemy.gameboard)
        renderPlayerGameboard(player.gameboard);
        renderEnemyGameboard(enemy.gameboard, player.gameboard)
    }

    /**
     * 
     */
    const reset = () => {
        startButton.disabled = false
        randomizeButton.disabled = false
        resetButton.disabled = true
        initBoards()
    }

    startButton.addEventListener('click', () => {
        isGamePlaying = true
        const message = "Que la partie commence!"
        const messageElement = document.createElement('p')
        messageElement.textContent = message
        messageBoard.prepend(messageElement)
        randomizeButton.disabled = true
        startButton.disabled = true
        resetButton.disabled = false
    })
    randomizeButton.addEventListener('click', initBoards)
    resetButton.disabled = true
    resetButton.addEventListener('click', reset)
    return { initBoards }
})()

export default DOM