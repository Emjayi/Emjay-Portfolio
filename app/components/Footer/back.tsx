"use client"

import { useEffect, useRef } from "react"
import type { Locale } from "@/lib/locale"

// Color palette - one color for each letter
const LETTER_COLORS = {
    C: "#FF6B6B", // Red
    O: "#FF8811", // Orange
    N: "#FFE66D", // Yellow
    T: "#688E26", // Green
    A: "#4ECDC4", // Cyan
    M: "#FF3377", // Pink
    E: "#392F5A", // Mint
    G: "#EE33FF", // Purple
    I: "#7733FF", // Violet
    U: "#454B66", // Royal Blue
    H: "#3DA35D", // Seafoam
}

const HIT_COLOR = "#292F36"
const BACKGROUND_COLOR = "#191919ff"
const DEFAULT_PADDLE_COLOR = "#ddd"
const LETTER_SPACING = 1
const WORD_SPACING = 3

const PIXEL_MAP = {
    P: [
        [1, 1, 1, 1],
        [1, 0, 0, 1],
        [1, 1, 1, 1],
        [1, 0, 0, 0],
        [1, 0, 0, 0],
    ],
    R: [
        [1, 1, 1, 1],
        [1, 0, 0, 1],
        [1, 1, 1, 1],
        [1, 0, 1, 0],
        [1, 0, 0, 1],
    ],
    O: [
        [1, 1, 1, 1],
        [1, 0, 0, 1],
        [1, 0, 0, 1],
        [1, 0, 0, 1],
        [1, 1, 1, 1],
    ],
    M: [
        [1, 0, 0, 0, 1],
        [1, 1, 0, 1, 1],
        [1, 0, 1, 0, 1],
        [1, 0, 0, 0, 1],
        [1, 0, 0, 0, 1],
    ],
    T: [
        [1, 1, 1, 1, 1],
        [0, 0, 1, 0, 0],
        [0, 0, 1, 0, 0],
        [0, 0, 1, 0, 0],
        [0, 0, 1, 0, 0],
    ],
    I: [
        [1, 1, 1],
        [0, 1, 0],
        [0, 1, 0],
        [0, 1, 0],
        [1, 1, 1],
    ],
    N: [
        [1, 0, 0, 0, 1],
        [1, 1, 0, 0, 1],
        [1, 0, 1, 0, 1],
        [1, 0, 0, 1, 1],
        [1, 0, 0, 0, 1],
    ],
    G: [
        [1, 1, 1, 1, 1],
        [1, 0, 0, 0, 0],
        [1, 0, 1, 1, 1],
        [1, 0, 0, 0, 1],
        [1, 1, 1, 1, 1],
    ],
    S: [
        [1, 1, 1, 1],
        [1, 0, 0, 0],
        [1, 1, 1, 1],
        [0, 0, 0, 1],
        [1, 1, 1, 1],
    ],
    A: [
        [0, 1, 1, 0],
        [1, 0, 0, 1],
        [1, 1, 1, 1],
        [1, 0, 0, 1],
        [1, 0, 0, 1],
    ],
    L: [
        [1, 0, 0, 0],
        [1, 0, 0, 0],
        [1, 0, 0, 0],
        [1, 0, 0, 0],
        [1, 1, 1, 1],
    ],
    Y: [
        [1, 0, 0, 0, 1],
        [0, 1, 0, 1, 0],
        [0, 0, 1, 0, 0],
        [0, 0, 1, 0, 0],
        [0, 0, 1, 0, 0],
    ],
    U: [
        [1, 0, 0, 1],
        [1, 0, 0, 1],
        [1, 0, 0, 1],
        [1, 0, 0, 1],
        [1, 1, 1, 1],
    ],
    D: [
        [1, 1, 1, 0],
        [1, 0, 0, 1],
        [1, 0, 0, 1],
        [1, 0, 0, 1],
        [1, 1, 1, 0],
    ],
    E: [
        [1, 1, 1, 1],
        [1, 0, 0, 0],
        [1, 1, 1, 1],
        [1, 0, 0, 0],
        [1, 1, 1, 1],
    ],
    C: [
        [1, 1, 1, 1],
        [1, 0, 0, 0],
        [1, 0, 0, 0],
        [1, 0, 0, 0],
        [1, 1, 1, 1],
    ],
    H: [
        [1, 0, 0, 1],
        [1, 0, 0, 1],
        [1, 1, 1, 1],
        [1, 0, 0, 1],
        [1, 0, 0, 1],
    ],
}

interface Pixel {
    x: number
    y: number
    size: number
    hit: boolean
    color: string
    letter: string
}

interface Ball {
    x: number
    y: number
    dx: number
    dy: number
    radius: number
    color: string
}

interface Paddle {
    x: number
    y: number
    width: number
    height: number
    targetY: number
    isVertical: boolean
    color: string
}

// Sample joined Persian glyphs from a single RTL text run. Sampling individual
// characters would break their shaping and dotted joins.
function drawPersianPixels(width: number, height: number): Pixel[] {
    const mask = document.createElement("canvas")
    mask.width = 120
    mask.height = 42
    const context = mask.getContext("2d", { willReadFrequently: true })
    if (!context) return []
    const cssFont = getComputedStyle(document.documentElement).getPropertyValue("--font-vazirmatn").trim()
    const font = cssFont || "Tahoma, Arial, sans-serif"
    context.textAlign = "center"
    context.textBaseline = "alphabetic"
    context.direction = "rtl"
    context.fillStyle = "#fff"
    context.font = `700 21px ${font}`
    context.fillText("تماس با من", 60, 19, 110)
    context.font = `600 11px ${font}`
    context.fillText("در ارتباط باشیم", 60, 36, 110)
    const rgba = context.getImageData(0, 0, mask.width, mask.height).data
    const colors = ["#8760ac", "#5a8396", "#6252a3", "#9d5492", "#58758d"]
    const size = Math.min(width * 0.96 / mask.width, height * 0.72 / mask.height, 9)
    const left = (width - size * mask.width) / 2
    const top = (height - size * mask.height) / 2
    const pixels: Pixel[] = []
    for (let y = 0; y < mask.height; y++) {
        for (let x = 0; x < mask.width; x++) {
            if (rgba[(y * mask.width + x) * 4 + 3] < 126) continue
            const band = Math.min(4, Math.floor(x / 24))
            pixels.push({ x: left + x * size, y: top + y * size, size, hit: false, color: colors[band], letter: String(band) })
        }
    }
    return pixels
}

export function BackForFooter({ locale }: { locale: Locale }) {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const pixelsRef = useRef<Pixel[]>([])
    const ballRef = useRef<Ball>({ x: 0, y: 0, dx: 0, dy: 0, radius: 0, color: LETTER_COLORS.C })
    const paddlesRef = useRef<Paddle[]>([])
    const scaleRef = useRef(1)
    const lastHitLetterRef = useRef<string>("C")

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext("2d")
        const letterLayer = document.createElement("canvas")
        const letterContext = letterLayer.getContext("2d")
        if (!ctx || !letterContext) return
        let paintLetters = true

        const resizeCanvas = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
            letterLayer.width = canvas.width
            letterLayer.height = canvas.height
            paintLetters = true
            scaleRef.current = Math.min(canvas.width / 1000, canvas.height / 1000)
            initializeGame()
        }

        const initializeGame = () => {
            const scale = scaleRef.current
            const LARGE_PIXEL_SIZE = 8 * scale
            const SMALL_PIXEL_SIZE = 4 * scale
            const BALL_SPEED = 6 * scale

            pixelsRef.current = []
            const words = ["CONTACT", "GET IN TOUCH"]

            const calculateWordWidth = (word: string, pixelSize: number) => {
                return (
                    word.split("").reduce((width, letter) => {
                        const letterWidth = PIXEL_MAP[letter as keyof typeof PIXEL_MAP]?.[0]?.length ?? 0
                        return width + letterWidth * pixelSize + LETTER_SPACING * pixelSize
                    }, 0) -
                    LETTER_SPACING * pixelSize
                )
            }

            const totalWidthLarge = calculateWordWidth(words[0], LARGE_PIXEL_SIZE)
            const totalWidthSmall = words[1].split(" ").reduce((width, word, index) => {
                return width + calculateWordWidth(word, SMALL_PIXEL_SIZE) + (index > 0 ? WORD_SPACING * SMALL_PIXEL_SIZE : 0)
            }, 0)
            const totalWidth = Math.max(totalWidthLarge, totalWidthSmall)
            const scaleFactor = (canvas.width * 0.8) / totalWidth

            const adjustedLargePixelSize = LARGE_PIXEL_SIZE * scaleFactor
            const adjustedSmallPixelSize = SMALL_PIXEL_SIZE * scaleFactor

            const largeTextHeight = 5 * adjustedLargePixelSize
            const smallTextHeight = 5 * adjustedSmallPixelSize
            const spaceBetweenLines = 5 * adjustedLargePixelSize
            const totalTextHeight = largeTextHeight + spaceBetweenLines + smallTextHeight

            let startY = (canvas.height - totalTextHeight) / 2

            words.forEach((word, wordIndex) => {
                const pixelSize = wordIndex === 0 ? adjustedLargePixelSize : adjustedSmallPixelSize
                const totalWidth =
                    wordIndex === 0
                        ? calculateWordWidth(word, adjustedLargePixelSize)
                        : words[1].split(" ").reduce((width, w, index) => {
                            return (
                                width +
                                calculateWordWidth(w, adjustedSmallPixelSize) +
                                (index > 0 ? WORD_SPACING * adjustedSmallPixelSize : 0)
                            )
                        }, 0)

                let startX = (canvas.width - totalWidth) / 2

                if (wordIndex === 1) {
                    // Second line: "GET IN TOUCH"
                    word.split(" ").forEach((subWord) => {
                        subWord.split("").forEach((letter) => {
                            const pixelMap = PIXEL_MAP[letter as keyof typeof PIXEL_MAP]
                            if (!pixelMap) return

                            // Get color for this letter
                            const letterColor = LETTER_COLORS[letter as keyof typeof LETTER_COLORS] || "#FFFFFF"

                            for (let i = 0; i < pixelMap.length; i++) {
                                for (let j = 0; j < pixelMap[i].length; j++) {
                                    if (pixelMap[i][j]) {
                                        const x = startX + j * pixelSize
                                        const y = startY + i * pixelSize
                                        pixelsRef.current.push({
                                            x,
                                            y,
                                            size: pixelSize,
                                            hit: false,
                                            color: letterColor,
                                            letter: letter,
                                        })
                                    }
                                }
                            }
                            startX += (pixelMap[0].length + LETTER_SPACING) * pixelSize
                        })
                        startX += WORD_SPACING * adjustedSmallPixelSize
                    })
                } else {
                    // First line: "CONTACT ME"
                    word.split("").forEach((letter) => {
                        const pixelMap = PIXEL_MAP[letter as keyof typeof PIXEL_MAP]
                        if (!pixelMap) return

                        // Get color for this letter
                        const letterColor = LETTER_COLORS[letter as keyof typeof LETTER_COLORS] || "#FFFFFF"

                        for (let i = 0; i < pixelMap.length; i++) {
                            for (let j = 0; j < pixelMap[i].length; j++) {
                                if (pixelMap[i][j]) {
                                    const x = startX + j * pixelSize
                                    const y = startY + i * pixelSize
                                    pixelsRef.current.push({
                                        x,
                                        y,
                                        size: pixelSize,
                                        hit: false,
                                        color: letterColor,
                                        letter: letter,
                                    })
                                }
                            }
                        }
                        startX += (pixelMap[0].length + LETTER_SPACING) * pixelSize
                    })
                }
                startY += wordIndex === 0 ? largeTextHeight + spaceBetweenLines : 0
            })

            if (locale === "fa") pixelsRef.current = drawPersianPixels(canvas.width, canvas.height)

            // Initialize ball position near the top right corner
            const ballStartX = canvas.width * 0.9
            const ballStartY = canvas.height * 0.1

            ballRef.current = {
                x: ballStartX,
                y: ballStartY,
                dx: -BALL_SPEED,
                dy: BALL_SPEED,
                radius: adjustedLargePixelSize / 2,
                color: LETTER_COLORS.C, // Initial ball color
            }

            const paddleWidth = adjustedLargePixelSize
            const paddleLength = 10 * adjustedLargePixelSize

            paddlesRef.current = [
                {
                    x: 0,
                    y: canvas.height / 2 - paddleLength / 2,
                    width: paddleWidth,
                    height: paddleLength,
                    targetY: canvas.height / 2 - paddleLength / 2,
                    isVertical: true,
                    color: DEFAULT_PADDLE_COLOR,
                },
                {
                    x: canvas.width - paddleWidth,
                    y: canvas.height / 2 - paddleLength / 2,
                    width: paddleWidth,
                    height: paddleLength,
                    targetY: canvas.height / 2 - paddleLength / 2,
                    isVertical: true,
                    color: DEFAULT_PADDLE_COLOR,
                },
                {
                    x: canvas.width / 2 - paddleLength / 2,
                    y: 0,
                    width: paddleLength,
                    height: paddleWidth,
                    targetY: canvas.width / 2 - paddleLength / 2,
                    isVertical: false,
                    color: DEFAULT_PADDLE_COLOR,
                },
                {
                    x: canvas.width / 2 - paddleLength / 2,
                    y: canvas.height - paddleWidth,
                    width: paddleLength,
                    height: paddleWidth,
                    targetY: canvas.width / 2 - paddleLength / 2,
                    isVertical: false,
                    color: DEFAULT_PADDLE_COLOR,
                },
            ]
        }

        const updateGame = () => {
            const ball = ballRef.current
            const paddles = paddlesRef.current

            ball.x += ball.dx
            ball.y += ball.dy

            if (ball.y - ball.radius < 0 || ball.y + ball.radius > canvas.height) {
                ball.dy = -ball.dy
            }
            if (ball.x - ball.radius < 0 || ball.x + ball.radius > canvas.width) {
                ball.dx = -ball.dx
            }

            paddles.forEach((paddle) => {
                if (paddle.isVertical) {
                    if (
                        ball.x - ball.radius < paddle.x + paddle.width &&
                        ball.x + ball.radius > paddle.x &&
                        ball.y > paddle.y &&
                        ball.y < paddle.y + paddle.height
                    ) {
                        ball.dx = -ball.dx
                        // Update paddle color to match the ball's color
                        paddle.color = ball.color
                    }
                } else {
                    if (
                        ball.y - ball.radius < paddle.y + paddle.height &&
                        ball.y + ball.radius > paddle.y &&
                        ball.x > paddle.x &&
                        ball.x < paddle.x + paddle.width
                    ) {
                        ball.dy = -ball.dy
                        // Update paddle color to match the ball's color
                        paddle.color = ball.color
                    }
                }
            })

            paddles.forEach((paddle) => {
                if (paddle.isVertical) {
                    paddle.targetY = ball.y - paddle.height / 2
                    paddle.targetY = Math.max(0, Math.min(canvas.height - paddle.height, paddle.targetY))
                    paddle.y += (paddle.targetY - paddle.y) * 0.1
                } else {
                    paddle.targetY = ball.x - paddle.width / 2
                    paddle.targetY = Math.max(0, Math.min(canvas.width - paddle.width, paddle.targetY))
                    paddle.x += (paddle.targetY - paddle.x) * 0.1
                }
            })

            pixelsRef.current.forEach((pixel) => {
                if (
                    !pixel.hit &&
                    ball.x + ball.radius > pixel.x &&
                    ball.x - ball.radius < pixel.x + pixel.size &&
                    ball.y + ball.radius > pixel.y &&
                    ball.y - ball.radius < pixel.y + pixel.size
                ) {
                    pixel.hit = true
                    paintLetters = true
                    // Change ball color to match the hit pixel's color
                    ball.color = pixel.color
                    lastHitLetterRef.current = pixel.letter

                    const centerX = pixel.x + pixel.size / 2
                    const centerY = pixel.y + pixel.size / 2
                    if (Math.abs(ball.x - centerX) > Math.abs(ball.y - centerY)) {
                        ball.dx = -ball.dx
                    } else {
                        ball.dy = -ball.dy
                    }
                }
            })
        }

        const drawGame = () => {
            if (!ctx) return

            // The lettering remains live: repaint the cached layer only when the ball hits it.
            if (paintLetters) {
                letterContext.fillStyle = BACKGROUND_COLOR
                letterContext.fillRect(0, 0, canvas.width, canvas.height)
                pixelsRef.current.forEach((pixel) => {
                    letterContext.fillStyle = pixel.hit ? HIT_COLOR : pixel.color
                    letterContext.fillRect(pixel.x, pixel.y, pixel.size, pixel.size)
                })
                paintLetters = false
            }
            ctx.drawImage(letterLayer, 0, 0)

            // Use the ball's current color
            ctx.fillStyle = ballRef.current.color
            ctx.beginPath()
            ctx.arc(ballRef.current.x, ballRef.current.y, ballRef.current.radius, 0, Math.PI * 2)
            ctx.fill()

            // Use each paddle's color
            paddlesRef.current.forEach((paddle) => {
                ctx.fillStyle = paddle.color
                ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height)
            })
        }

        let frame = 0
        let live = true
        const media = window.matchMedia("(prefers-reduced-motion: reduce)")
        const paint = () => {
            resizeCanvas()
            drawGame()
        }
        const gameLoop = () => {
            updateGame()
            drawGame()
            frame = requestAnimationFrame(gameLoop)
        }
        const syncMotion = () => {
            cancelAnimationFrame(frame)
            if (!media.matches && !document.hidden && !document.documentElement.hasAttribute("data-page-scrolling")) {
                frame = requestAnimationFrame(gameLoop)
            }
        }
        paint()
        syncMotion()
        window.addEventListener("resize", paint)
        media.addEventListener("change", syncMotion)
        document.addEventListener("visibilitychange", syncMotion)
        document.addEventListener("portfolio:scrollstate", syncMotion)
        if (locale === "fa") document.fonts.ready.then(() => { if (live) paint() })

        return () => {
            live = false
            cancelAnimationFrame(frame)
            window.removeEventListener("resize", paint)
            media.removeEventListener("change", syncMotion)
            document.removeEventListener("visibilitychange", syncMotion)
            document.removeEventListener("portfolio:scrollstate", syncMotion)
        }
    }, [locale])

    return <canvas
        ref={canvasRef}
        className="fixed top-0 left-0 w-full h-full"
        aria-hidden="true"
    />
}

export default BackForFooter
