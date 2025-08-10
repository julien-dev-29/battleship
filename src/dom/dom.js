import Gameboard from "../gameboard/gameboard"

const dom = (() => {

    /**
     * 
     */
    const initDOMBoard = (board, player) => {
        board.forEach(row => {
            const rowElement = document.createElement('div')
            row.forEach(square => {
                const squareElement = document.createElement('div')
                squareElement.classList.add('square')
                squareElement.dataset['x'] = square.x
                squareElement.dataset['y'] = square.y
                squareElement.dataset['ship'] = square.ship
                squareElement.dataset['attacked'] = square.attacked
                squareElement.dataset['missedAttack'] = square.missedAttack
                rowElement.append(squareElement)
            })
            document.querySelector(`.board-${player}`).append(rowElement)
        })
    }

    const updateGameboard = (/** @type {Gameboard}*/gameboard, player) => {
        document.querySelector(`.board-${player}`).replaceChildren()
        gameboard.board.forEach(row => {
            const rowElement = document.createElement('div')
            row.forEach(square => {
                const squareElement = document.createElement('div')
                squareElement.classList.add('square')
                squareElement.dataset['x'] = square.x
                squareElement.dataset['y'] = square.y
                if (square.ship && player === "player") squareElement.classList.add('ship')
                squareElement.dataset['ship'] = square.ship
                squareElement.dataset['attacked'] = square.attacked
                if (square.attacked) squareElement.classList.add('attacked')
                squareElement.dataset['missedAttack'] = square.missedAttack
                if (square.missedAttack) squareElement.classList.add('missed')
                if (player === "enemy") {
                    squareElement.addEventListener('click', (e) => {
                        try {
                            gameboard.receiveAttack(e.target.dataset['x'], e.target.dataset['y'])
                        } catch (error) {
                            alert(error.message)
                        }
                        updateGameboard(gameboard, player)
                    })
                }
                rowElement.append(squareElement)
            })
            document.querySelector(`.board-${player}`).append(rowElement)
        })
    }
    return { initDOMBoard, updateGameboard }
})()

export default dom