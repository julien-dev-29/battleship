import './style.css'
import Player from './player/player.js'
import dom from './dom/dom.js';
import handlers from './events/handlers.js';

const player = new Player()

player.gameboard.placeShip('carrier', 0, 0, "v")
player.gameboard.placeShip('battleship', 2, 0, "v")
player.gameboard.placeShip('cruiser', 2, 5, "h")
player.gameboard.placeShip('submarine', 7, 0, "h")
player.gameboard.placeShip('destroyer', 4, 7, "h")

const enemy = new Player()
enemy.gameboard.placeShip('carrier', 1, 1, "v")
enemy.gameboard.placeShip('battleship', 3, 0, "v")
enemy.gameboard.placeShip('cruiser', 2, 5, "h")
enemy.gameboard.placeShip('submarine', 7, 0, "h")
enemy.gameboard.placeShip('destroyer', 5, 7, "h")
dom.updateGameboard(enemy.gameboard, "enemy")
dom.updateGameboard(player.gameboard, "player")

