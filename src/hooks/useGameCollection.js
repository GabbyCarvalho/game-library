import { useState } from "react"

export default function useGameCollection () {
    const [games, setGames] = useState (() => {
    const storedGames = localStorage.getItem("obc-game-lib")
    if(!storedGames) return []
    return JSON.parse(storedGames)
  })

  const addGame = ({title, cover}) => {
    const id = Math.floor(Math.random() * 10000) //serve pra gerar um numero aleatorio entre 0 e um milhao, pq id precisa ser unico
    const game = { id, title, cover}
    setGames(state => {
      const newState = [...state, game]
      localStorage.setItem("obc-game-lib", JSON.stringify(newState))
      return newState
    })
      
  }//  ˆ salva no local storage do navegador e no estado (na pagina) ˆ

  const removeGame = (id) => {
    setGames(state => {
      const newState = state.filter(game => game.id !== id)
      localStorage.setItem("obc-game-lib", JSON.stringify(newState))
      return newState
    })
  }

  return {games, addGame, removeGame}
}