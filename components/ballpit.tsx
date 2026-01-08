"use client"

import { useRef, useEffect } from "react"

interface BallpitProps {
  followCursor?: boolean
  count?: number
  colors?: number[]
  minSize?: number
  maxSize?: number
  gravity?: number
  friction?: number
  wallBounce?: number
}

interface Ball {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  color: string
}

export default function Ballpit({
  followCursor = true,
  count = 100,
  colors = [0x0ea5e9, 0x8b5cf6, 0x14b8a6, 0xffffff, 0xf59e0b],
  minSize = 0.4,
  maxSize = 1,
  gravity = 0.01,
  friction = 0.9975,
  wallBounce = 0.95,
}: BallpitProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const ballsRef = useRef<Ball[]>([])
  const mouseRef = useRef({ x: 0, y: 0 })
  const animationRef = useRef<number>()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener("resize", resize)

    // Initialize balls
    const initBalls = () => {
      ballsRef.current = []
      for (let i = 0; i < count; i++) {
        const radius = (minSize + Math.random() * (maxSize - minSize)) * 20
        ballsRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 2,
          vy: (Math.random() - 0.5) * 2,
          radius,
          color: `#${colors[Math.floor(Math.random() * colors.length)].toString(16).padStart(6, "0")}`,
        })
      }
    }
    initBalls()

    // Mouse move handler
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
    }
    if (followCursor) {
      window.addEventListener("mousemove", handleMouseMove)
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      ballsRef.current.forEach((ball, i) => {
        // Apply gravity
        ball.vy += gravity

        // Apply friction
        ball.vx *= friction
        ball.vy *= friction

        // Follow cursor
        if (followCursor && mouseRef.current) {
          const dx = mouseRef.current.x - ball.x
          const dy = mouseRef.current.y - ball.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 150) {
            const force = (150 - dist) / 150
            ball.vx += (dx / dist) * force * 0.3
            ball.vy += (dy / dist) * force * 0.3
          }
        }

        // Update position
        ball.x += ball.vx
        ball.y += ball.vy

        // Wall collisions
        if (ball.x - ball.radius < 0) {
          ball.x = ball.radius
          ball.vx *= -wallBounce
        } else if (ball.x + ball.radius > canvas.width) {
          ball.x = canvas.width - ball.radius
          ball.vx *= -wallBounce
        }

        if (ball.y - ball.radius < 0) {
          ball.y = ball.radius
          ball.vy *= -wallBounce
        } else if (ball.y + ball.radius > canvas.height) {
          ball.y = canvas.height - ball.radius
          ball.vy *= -wallBounce
        }

        // Ball collisions
        for (let j = i + 1; j < ballsRef.current.length; j++) {
          const other = ballsRef.current[j]
          const dx = other.x - ball.x
          const dy = other.y - ball.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          const minDist = ball.radius + other.radius

          if (dist < minDist) {
            // Collision response
            const angle = Math.atan2(dy, dx)
            const targetX = ball.x + Math.cos(angle) * minDist
            const targetY = ball.y + Math.sin(angle) * minDist
            const ax = (targetX - other.x) * 0.1
            const ay = (targetY - other.y) * 0.1
            ball.vx -= ax
            ball.vy -= ay
            other.vx += ax
            other.vy += ay
          }
        }

        // Draw ball with gradient
        const gradient = ctx.createRadialGradient(
          ball.x - ball.radius * 0.3,
          ball.y - ball.radius * 0.3,
          0,
          ball.x,
          ball.y,
          ball.radius,
        )
        gradient.addColorStop(0, ball.color)
        gradient.addColorStop(1, ball.color + "80")

        ctx.beginPath()
        ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()

        // Add shine
        ctx.beginPath()
        ctx.arc(ball.x - ball.radius * 0.3, ball.y - ball.radius * 0.3, ball.radius * 0.3, 0, Math.PI * 2)
        ctx.fillStyle = "rgba(255, 255, 255, 0.3)"
        ctx.fill()
      })

      animationRef.current = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener("resize", resize)
      window.removeEventListener("mousemove", handleMouseMove)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [followCursor, count, colors, minSize, maxSize, gravity, friction, wallBounce])

  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none" />
}
