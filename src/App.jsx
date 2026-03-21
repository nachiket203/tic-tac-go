// import { useState, useEffect, useRef } from 'react'
// import Board from "./components/Board"
// import './App.css'

// function App() {
//   const initialGameState = {
//     board: Array(9).fill(null),
//     turn: "X",
//     xMoves: [],
//     oMoves: [],
//     winner: null,
//     winningLine: null,
//     hoverIndex: null,
//   }

//   const [game, setGame] = useState(initialGameState)

//   const {
//     board,
//     turn,
//     xMoves,
//     oMoves,
//     winner,
//     winningLine,
//     hoverIndex,
//   } = game

//   const pieceLimit = 3

//   const winPatterns = [
//   [0,1,2],
//   [3,4,5],
//   [6,7,8],
//   [0,3,6],
//   [1,4,7],
//   [2,5,8],
//   [0,4,8],
//   [2,4,6]
// ]

// const socketRef = useRef(null)


// useEffect(() => {
//   const socket = new WebSocket("ws://127.0.0.1:8000/ws")

//   socketRef.current = socket

//   socket.onopen = () => {
//     console.log("WebSocket connected")
//   }

//   socket.onmessage = (event) => {
//     console.log("Recievd : ", event.data)
//     const data = JSON.parse(event.data)

//     if(data.type === "move"){
//       console.log("Move recieved:", data.index)
//       applyMove(data.index)
//     }
//   }

//   return () => socket.close()

// },[])

// function checkWinner(board){
//   for(let pattern of winPatterns){
//     const [a,b,c] = pattern

//     if(
//       board[a] && 
//       board[a] === board[b] &&
//       board[a] === board[c]
//     ){
//       return {player:board[a], line:pattern}
//     }
//   }
//   return null
// }

// function resetGame(){
//   setGame(initialGameState)
// }



// function handleClick(index){
//   if (winner) return
//   if (board[index] !== null) return

//   socketRef.current.send(JSON.stringify({
//     type:"move",
//     index :  index
//   }))

//   // const newBoard = [...board]

//   // if (turn === "X") {
//   //   newBoard[index] = "X"
//   //   const updatedMoves = [...xMoves, index]
//   //   setXMoves(updatedMoves)

//   // } else {

//   //   newBoard[index] = "O"
//   //   const updatedMoves = [...OMoves, index]
//   //   setOMoves(updatedMoves)
//   // }

//   // const result = checkWinner(newBoard)

//   // if (result) {
//   //   setBoard(newBoard)
//   //   setWinner(result.player)
//   //   setWinningLine(result.line)
//   //   return
//   // }

//   // // expiration happens only if no win

//   // if (turn === "X") {

//   //   const updatedMoves = [...xMoves, index]

//   //   if (updatedMoves.length > pieceLimit) {
//   //     const oldest = updatedMoves.shift()
//   //     newBoard[oldest] = null
//   //     setXMoves(updatedMoves)
//   //   }

//   // } else {

//   //   const updatedMoves = [...OMoves, index]

//   //   if (updatedMoves.length > pieceLimit) {
//   //     const oldest = updatedMoves.shift()
//   //     newBoard[oldest] = null
//   //     setOMoves(updatedMoves)
//   //   }

//   // }
  
//   // // setBoard(newBoard)

//   // // setTurn(turn === "X" ? "O" : "X")
// }

// function applyMove(index){
//   setGame(prev => {
//     if (prev.winner || prev.board[index] !== null) {
//       return prev
//     }

//     const newBoard = [...prev.board]
//     const newXMoves = [...prev.xMoves]
//     const newOMoves = [...prev.oMoves]
//     const currentTurn = prev.turn

//     // Place the new piece first, then evaluate win state on that board.
//     if (currentTurn === "X") {
//       newBoard[index] = "X"
//       newXMoves.push(index)
//     } else {
//       newBoard[index] = "O"
//       newOMoves.push(index)
//     }

//     const result = checkWinner(newBoard)

//     if (result) {
//       return {
//         ...prev,
//         board: newBoard,
//         xMoves: newXMoves,
//         oMoves: newOMoves,
//         winner: result.player,
//         winningLine: result.line,
//       }
//     }

//     // Expire only the oldest piece of the active player when over the limit.
//     if (currentTurn === "X" && newXMoves.length > pieceLimit) {
//       const oldest = newXMoves.shift()
//       newBoard[oldest] = null
//     }

//     if (currentTurn === "O" && newOMoves.length > pieceLimit) {
//       const oldest = newOMoves.shift()
//       newBoard[oldest] = null
//     }

//     return {
//       ...prev,
//       board: newBoard,
//       xMoves: newXMoves,
//       oMoves: newOMoves,
//       turn: currentTurn === "X" ? "O" : "X",
//     }
//   })
// }

// const fadingX = xMoves.length === pieceLimit ? xMoves[0] : null
// const fadingO = oMoves.length === pieceLimit ? oMoves[0] : null

// const nextDisappear = 
//   turn === "X"
//   ? (xMoves.length === pieceLimit ? xMoves[0] : null)
//   : (oMoves.length === pieceLimit ? oMoves[0] : null)

// return (
//     <div style={{
//       display: "flex",
//       flexDirection: "column",
//       alignItems: "center",
//       justifyContent: "center",
//       height: "100vh",
//       gap:"30px"
//     }}>
//       <h1 style={{fontSize:"69px"}}>TicTacGo</h1>

//       <h2>
//   {winner ? `Winner: ${winner}` : `Turn: ${turn}`}
//       </h2>
//       <Board 
//         board = {board}
//         handleClick={handleClick}
//         fadingX = {fadingX}
//         fadingO={fadingO}
//         winningLine = {winningLine}
//         nextDisappear={nextDisappear}
//         hoverIndex = {hoverIndex}
//         setHoverIndex = {(index) => setGame(prev => ({ ...prev, hoverIndex: index }))}
//         turn = {turn}
//       />
        
//         <div style={{display:"flex", justifyContent:"center"}}></div>
//         <button
//           onClick={resetGame}
//           style={{
//             marginTop: "20px",
//             padding: "10px 20px",
//             borderRadius:"8px",
//             fontSize: "16px",
//             cursor:"pointer",
            
//           }}
//         >Reset Game</button></div>
        
      
    
//   )
// }

// export default App


import { useState, useRef } from 'react'
import Board from "./components/Board"
import './App.css'

// In development this reads from .env file (ws://127.0.0.1:8000)
// In production Vercel will use .env.production (wss://your-app.onrender.com)
const WS_URL = import.meta.env.VITE_WS_URL || "ws://127.0.0.1:8000"

function App() {

  // ─── Which screen to show ───────────────────────────────────────────────────
  // The app is always in exactly one of these three states.
  // "lobby"   → user hasn't joined a room yet
  // "waiting" → user connected, waiting for opponent to join
  // "game"    → both players present, game is running
  const [screen, setScreen] = useState("lobby")

  // ─── Room + player identity ──────────────────────────────────────────────────
  const [roomCode, setRoomCode] = useState("")     // e.g. "XK42AB"
  const [joinInput, setJoinInput] = useState("")   // what user types in the join box
  const [role, setRole] = useState(null)           // "X" or "O" — server decides this
  const [error, setError] = useState(null)         // any error message to show

  // ─── WebSocket reference ─────────────────────────────────────────────────────
  // useRef stores the socket object without causing re-renders when it changes.
  // (If we used useState for this, every message would trigger a full re-render)
  const socketRef = useRef(null)

  // ─── Game state — everything comes from the server ───────────────────────────
  // We no longer calculate any of this ourselves. The server sends it pre-computed
  // and we just store it here to render.
  const [game, setGame] = useState({
    board: Array(9).fill(null),   // 9 cells, null = empty, "X" or "O" = filled
    turn: "X",                    // whose turn it is right now
    winner: null,                 // null, "X", or "O"
    winning_line: null,           // e.g. [0,1,2] — which cells to highlight green
    fading_x: null,               // index of X's oldest piece (shown dim)
    fading_o: null,               // index of O's oldest piece (shown dim)
    next_disappear: null,         // index of the piece that will vanish next move
  })

  // ─── Connect to a room via WebSocket ─────────────────────────────────────────
  // This function is called both when creating AND joining a room.
  // By the time we call this, we already have the room code.
  function connectToRoom(code) {
    const socket = new WebSocket(`${WS_URL}/ws/${code}`)
    socketRef.current = socket

    // onmessage fires every time the server sends us something.
    // Every message is a JSON object with a "type" field that tells us what to do.
    socket.onmessage = (event) => {
      const data = JSON.parse(event.data)
      console.log("Received:", data)

      if (data.type === "error") {
        // Server rejected us (room full, room not found, etc.)
        setError(data.message)
        setScreen("lobby")
        socket.close()
        return
      }

      if (data.type === "role") {
        // Server is telling us "you are X" or "you are O"
        // This is the first message we get after connecting.
        setRole(data.role)
        setScreen("waiting")
        return
      }

      if (data.type === "start") {
        // Both players are now connected — the game can begin.
        // Server sends this to BOTH players simultaneously.
        setScreen("game")
        return
      }

      if (data.type === "state") {
        // The main message type — sent after every move.
        // Contains the full updated board + all computed display info.
        // We also update role here because the server attaches it to every state message.
        setRole(data.role)
        setGame({
          board: data.board,
          turn: data.turn,
          winner: data.winner,
          winning_line: data.winning_line,
          fading_x: data.fading_x,
          fading_o: data.fading_o,
          next_disappear: data.next_disappear,
        })
        // If we somehow get a state message before seeing "start", jump to game screen
        setScreen("game")
        return
      }
    }

    socket.onclose = () => {
      // If the connection drops during a game, show an error
      setError("Connection lost. Please refresh.")
    }
  }

  // ─── Create a new room ────────────────────────────────────────────────────────
  // Step 1: POST to /room to get a fresh room code from the server
  // Step 2: Connect via WebSocket using that code
  // We use HTTP for step 1 because it's a one-time setup action, not ongoing communication.
  // The trick: WebSocket URLs start with ws://, HTTP URLs start with http://
  // So we swap the protocol: "ws://..." → "http://..."
  async function createRoom() {
    try {
      const res = await fetch(`${WS_URL.replace("ws://", "http://").replace("wss://", "https://")}/room`, {
        method: "POST"
      })
      const data = await res.json()
      setRoomCode(data.code)
      connectToRoom(data.code)
    } catch (e) {
      setError("Could not reach server. Is the backend running?")
    }
  }

  // ─── Join an existing room ────────────────────────────────────────────────────
  // The user typed a room code and clicked Join.
  // We just connect directly via WebSocket — no HTTP needed here.
  function joinRoom() {
    if (!joinInput.trim()) return
    const code = joinInput.toUpperCase().trim()
    setRoomCode(code)
    connectToRoom(code)
  }

  // ─── Handle a square being clicked ───────────────────────────────────────────
  // Instead of running game logic here (like the old code did),
  // we just send the index to the server and let it decide if the move is valid.
  // The server will respond with a new "state" message.
  function handleClick(index) {
    if (!socketRef.current) return
    if (game.winner) return                  // game is over
    if (game.board[index] !== null) return   // cell already occupied
    if (role !== game.turn) return           // not your turn — don't even send

    socketRef.current.send(JSON.stringify({ type: "move", index }))
  }

  // ─── Reset button ─────────────────────────────────────────────────────────────
  // Tell the server to reset. It will broadcast a fresh state to both players.
  function resetGame() {
    if (!socketRef.current) return
    socketRef.current.send(JSON.stringify({ type: "reset" }))
  }

  // ─── Hover state (local only — no need to involve server) ────────────────────
  const [hoverIndex, setHoverIndex] = useState(null)


  // ════════════════════════════════════════════════════════════════════════════
  // RENDER — three different screens
  // ════════════════════════════════════════════════════════════════════════════

  // --- Screen 1: Lobby ---
  if (screen === "lobby") {
    return (
      <div style={centerStyle}>
        <h1 style={{ fontSize: "64px", margin: 0 }}>TicTacGo</h1>
        <p style={{ color: "#888", margin: 0 }}>Multiplayer · 3-piece limit</p>

        {error && (
          <p style={{ color: "red", background: "#fff0f0", padding: "8px 16px", borderRadius: "8px" }}>
            {error}
          </p>
        )}

        <button onClick={createRoom} style={btnStyle}>
          Create new room
        </button>

        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          <input
            value={joinInput}
            onChange={e => setJoinInput(e.target.value.toUpperCase())}
            onKeyDown={e => e.key === "Enter" && joinRoom()}
            placeholder="Room code"
            maxLength={6}
            style={{
              padding: "10px 14px",
              fontSize: "18px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              width: "130px",
              textAlign: "center",
              letterSpacing: "4px",
              fontWeight: "bold",
            }}
          />
          <button onClick={joinRoom} style={btnStyle}>Join</button>
        </div>
      </div>
    )
  }

  // --- Screen 2: Waiting for opponent ---
  if (screen === "waiting") {
    return (
      <div style={centerStyle}>
        <h1 style={{ fontSize: "64px", margin: 0 }}>TicTacGo</h1>
        <p style={{ fontSize: "20px", margin: 0 }}>
          You are <strong style={{ fontSize: "28px" }}>{role}</strong>
        </p>
        <p style={{ color: "#888", margin: 0 }}>Share this code with your opponent:</p>
        <div style={{
          fontSize: "48px",
          fontWeight: "bold",
          letterSpacing: "10px",
          padding: "16px 32px",
          border: "2px dashed #ccc",
          borderRadius: "12px",
        }}>
          {roomCode}
        </div>
        <p style={{ color: "#aaa" }}>Waiting for opponent to join...</p>
      </div>
    )
  }

  // --- Screen 3: Game ---
  const { board, turn, winner, winning_line, fading_x, fading_o, next_disappear } = game
  const isMyTurn = role === turn

  return (
    <div style={{ ...centerStyle, gap: "20px" }}>
      <h1 style={{ fontSize: "60px", margin: 0 }}>TicTacGo</h1>

      {/* Room info bar */}
      <div style={{ fontSize: "14px", color: "#aaa", letterSpacing: "1px" }}>
        ROOM <strong style={{ color: "#666", letterSpacing: "4px" }}>{roomCode}</strong>
        {" · "}
        YOU ARE <strong style={{ color: "#333" }}>{role}</strong>
      </div>

      {/* Status message */}
      <h2 style={{ margin: 0, fontSize: "24px" }}>
        {winner
          ? (winner === role ? "You win! 🎉" : `${winner} wins. You lose.`)
          : isMyTurn
            ? "Your turn"
            : "Opponent's turn..."}
      </h2>

      <Board
        board={board}
        handleClick={handleClick}
        fadingX={fading_x}
        fadingO={fading_o}
        winningLine={winning_line}
        nextDisappear={next_disappear}
        hoverIndex={hoverIndex}
        setHoverIndex={setHoverIndex}
        turn={turn}
      />

      <button onClick={resetGame} style={btnStyle}>Reset game</button>
    </div>
  )
}

// ─── Shared styles ─────────────────────────────────────────────────────────────
const centerStyle = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "100vh",
  gap: "16px",
}

const btnStyle = {
  padding: "10px 28px",
  fontSize: "16px",
  borderRadius: "8px",
  cursor: "pointer",
  border: "1px solid #ccc",
  background: "white",
}

export default App
