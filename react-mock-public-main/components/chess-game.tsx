"use client"

import { useState } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"

type PieceType = "king" | "queen" | "rook" | "bishop" | "knight" | "pawn"
type PieceColor = "white" | "black"

interface Piece {
  type: PieceType
  color: PieceColor
}

interface Position {
  row: number
  col: number
}

const PIECE_SYMBOLS: Record<PieceColor, Record<PieceType, string>> = {
  white: {
    king: "♔",
    queen: "♕",
    rook: "♖",
    bishop: "♗",
    knight: "♘",
    pawn: "♙",
  },
  black: {
    king: "♚",
    queen: "♛",
    rook: "♜",
    bishop: "♝",
    knight: "♞",
    pawn: "♟",
  },
}

const initialBoard: (Piece | null)[][] = [
  [
    { type: "rook", color: "black" },
    { type: "knight", color: "black" },
    { type: "bishop", color: "black" },
    { type: "queen", color: "black" },
    { type: "king", color: "black" },
    { type: "bishop", color: "black" },
    { type: "knight", color: "black" },
    { type: "rook", color: "black" },
  ],
  Array(8).fill({ type: "pawn", color: "black" }),
  Array(8).fill(null),
  Array(8).fill(null),
  Array(8).fill(null),
  Array(8).fill(null),
  Array(8).fill({ type: "pawn", color: "white" }),
  [
    { type: "rook", color: "white" },
    { type: "knight", color: "white" },
    { type: "bishop", color: "white" },
    { type: "queen", color: "white" },
    { type: "king", color: "white" },
    { type: "bishop", color: "white" },
    { type: "knight", color: "white" },
    { type: "rook", color: "white" },
  ],
]

interface ChessGameProps {
  onClose: () => void
}

export function ChessGame({ onClose }: ChessGameProps) {
  const [board, setBoard] = useState<(Piece | null)[][]>(initialBoard)
  const [selectedSquare, setSelectedSquare] = useState<Position | null>(null)
  const [currentTurn, setCurrentTurn] = useState<PieceColor>("white")
  const [validMoves, setValidMoves] = useState<Position[]>([])

  const isValidMove = (from: Position, to: Position, piece: Piece): boolean => {
    const rowDiff = to.row - from.row
    const colDiff = to.col - from.col
    const targetPiece = board[to.row][to.col]

    // Can't capture your own piece
    if (targetPiece && targetPiece.color === piece.color) return false

    switch (piece.type) {
      case "pawn":
        const direction = piece.color === "white" ? -1 : 1
        // Move forward one square
        if (colDiff === 0 && rowDiff === direction && !targetPiece) return true
        // Move forward two squares from starting position
        const startRow = piece.color === "white" ? 6 : 1
        if (
          colDiff === 0 &&
          rowDiff === direction * 2 &&
          from.row === startRow &&
          !targetPiece &&
          !board[from.row + direction][from.col]
        )
          return true
        // Capture diagonally
        if (Math.abs(colDiff) === 1 && rowDiff === direction && targetPiece) return true
        return false

      case "rook":
        return (rowDiff === 0 || colDiff === 0) && isPathClear(from, to)

      case "bishop":
        return Math.abs(rowDiff) === Math.abs(colDiff) && isPathClear(from, to)

      case "queen":
        return (rowDiff === 0 || colDiff === 0 || Math.abs(rowDiff) === Math.abs(colDiff)) && isPathClear(from, to)

      case "knight":
        return (
          (Math.abs(rowDiff) === 2 && Math.abs(colDiff) === 1) || (Math.abs(rowDiff) === 1 && Math.abs(colDiff) === 2)
        )

      case "king":
        return Math.abs(rowDiff) <= 1 && Math.abs(colDiff) <= 1

      default:
        return false
    }
  }

  const isPathClear = (from: Position, to: Position): boolean => {
    const rowStep = to.row > from.row ? 1 : to.row < from.row ? -1 : 0
    const colStep = to.col > from.col ? 1 : to.col < from.col ? -1 : 0
    let currentRow = from.row + rowStep
    let currentCol = from.col + colStep

    while (currentRow !== to.row || currentCol !== to.col) {
      if (board[currentRow][currentCol]) return false
      currentRow += rowStep
      currentCol += colStep
    }

    return true
  }

  const getValidMoves = (position: Position): Position[] => {
    const piece = board[position.row][position.col]
    if (!piece) return []

    const moves: Position[] = []
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        if (isValidMove(position, { row, col }, piece)) {
          moves.push({ row, col })
        }
      }
    }
    return moves
  }

  const handleSquareClick = (row: number, col: number) => {
    const piece = board[row][col]

    // If no square is selected
    if (!selectedSquare) {
      if (piece && piece.color === currentTurn) {
        setSelectedSquare({ row, col })
        setValidMoves(getValidMoves({ row, col }))
      }
      return
    }

    // If clicking the same square, deselect
    if (selectedSquare.row === row && selectedSquare.col === col) {
      setSelectedSquare(null)
      setValidMoves([])
      return
    }

    const selectedPiece = board[selectedSquare.row][selectedSquare.col]
    if (!selectedPiece) return

    // If clicking another piece of the same color, select that instead
    if (piece && piece.color === currentTurn) {
      setSelectedSquare({ row, col })
      setValidMoves(getValidMoves({ row, col }))
      return
    }

    // Try to move
    if (isValidMove(selectedSquare, { row, col }, selectedPiece)) {
      const newBoard = board.map((r) => [...r])
      newBoard[row][col] = selectedPiece
      newBoard[selectedSquare.row][selectedSquare.col] = null
      setBoard(newBoard)
      setCurrentTurn(currentTurn === "white" ? "black" : "white")
      setSelectedSquare(null)
      setValidMoves([])
    }
  }

  const isValidMoveSquare = (row: number, col: number): boolean => {
    return validMoves.some((move) => move.row === row && move.col === col)
  }

  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
      <div
        className="w-full h-full flex flex-col items-center justify-center p-4 relative"
        style={{ backgroundColor: "#9B8671" }}
      >
        <Button
          onClick={onClose}
          variant="ghost"
          size="icon"
          className="absolute top-4 right-4 text-black hover:bg-black/10"
        >
          <X className="w-6 h-6" />
        </Button>

        <div className="absolute top-4 left-4 bg-zinc-900 rounded-lg p-4 max-w-xs shadow-xl">
          <img src="/images/unnamed-20-283-29.webp" alt="Chess.com" className="w-full h-auto rounded-lg mb-3" />
          <Button
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold"
            onClick={() => window.open("https://www.chess.com", "_blank")}
          >
            Play Real Opponents on Chess.com
          </Button>
        </div>

        {/* Chess Board */}
        <div className="grid grid-cols-8 gap-0 border-4 border-black shadow-2xl">
          {board.map((row, rowIndex) =>
            row.map((piece, colIndex) => {
              const isLight = (rowIndex + colIndex) % 2 === 0
              const isSelected = selectedSquare?.row === rowIndex && selectedSquare?.col === colIndex
              const isValidMove = isValidMoveSquare(rowIndex, colIndex)

              return (
                <button
                  key={`${rowIndex}-${colIndex}`}
                  onClick={() => handleSquareClick(rowIndex, colIndex)}
                  className="w-16 h-16 flex items-center justify-center text-4xl relative transition-all hover:opacity-80"
                  style={{
                    backgroundColor: isLight ? "#9B8671" : "#000000",
                    color: piece?.color === "white" ? "#FFFFFF" : "#000000",
                    border: isSelected ? "4px solid #22c55e" : "none",
                  }}
                >
                  {piece && PIECE_SYMBOLS[piece.color][piece.type]}
                  {isValidMove && (
                    <div
                      className="absolute inset-0 flex items-center justify-center"
                      style={{
                        backgroundColor: "rgba(34, 197, 94, 0.3)",
                      }}
                    >
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{
                          backgroundColor: "rgba(34, 197, 94, 0.8)",
                        }}
                      />
                    </div>
                  )}
                </button>
              )
            }),
          )}
        </div>

        {/* Instructions */}
        <div className="mt-4 text-center text-black max-w-xl">
          <p className="text-base font-semibold">
            Click a piece to select it, then click a highlighted square to move.
          </p>
        </div>
      </div>
    </div>
  )
}
