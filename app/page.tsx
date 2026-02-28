"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export default function Home() {

  const heroRef = useRef<HTMLDivElement | null>(null)
  const titleRef = useRef<HTMLDivElement | null>(null)
  const statsRef = useRef<(HTMLDivElement | null)[]>([])
  const imageRef = useRef<HTMLImageElement | null>(null)
  const bgRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {

    if (!heroRef.current || !titleRef.current || !imageRef.current) return

    // ===== Headline Animation =====
    gsap.fromTo(
      titleRef.current.children,
      {
        opacity: 0,
        y: 40,
        scale: 0.95
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        stagger: 0.07,
        duration: 1,
        ease: "power4.out"
      }
    )

    // ===== Stats Fade Animation =====
    gsap.from(statsRef.current, {
      opacity: 0,
      y: 25,
      stagger: 0.3,
      delay: 0.8,
      duration: 0.8,
      ease: "power3.out"
    })

    // ===== Number Counting Effect =====
    statsRef.current.forEach((el) => {
  if (!el) return

  const numberEl = el.querySelector(".count")
  if (!numberEl) return

  const symbol = numberEl.getAttribute("data-symbol") || ""
  const finalValue = parseInt(numberEl.textContent || "0")

  const counter = { val: 0 }

  gsap.to(counter, {
    val: finalValue,
    duration: 2,
    ease: "power2.out",
    onUpdate: () => {
      numberEl.textContent = Math.floor(counter.val) + symbol
    }
  })
})

    // ===== Scroll Timeline =====
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "+=1800",
        scrub: 1,
        pin: true
      }
    })

    // Background subtle zoom
    tl.to(bgRef.current, {
      scale: 1.2,
      opacity: 0.4
    }, 0)

    // Horizontal movement + 3D tilt
    tl.fromTo(
      imageRef.current,
      { x: -500, scale: 0.9, rotationY: -10 },
      { x: 700, scale: 1.2, rotationY: 15, ease: "none" },
      0
    )

  }, [])

  return (
    <main className="bg-black text-white overflow-hidden">

      <section
        ref={heroRef}
        className="h-screen flex flex-col justify-center items-center relative overflow-hidden px-6 perspective-[1000px]"
      >

        {/* Background Glow */}
        <div
          ref={bgRef}
          className="absolute inset-0 bg-gradient-to-br from-purple-800 via-black to-blue-900 opacity-20"
        />

        {/* Headline */}
        <div
          ref={titleRef}
          className="flex flex-wrap justify-center text-5xl md:text-7xl font-bold tracking-[1rem] mb-14 z-10"
        >
          {"WELCOME ITZ FIZZ".split("").map((letter, index) => (
            <span
              key={index}
              className="inline-block opacity-0 drop-shadow-[0_0_12px_rgba(255,255,255,0.3)]"
            >
              {letter === " " ? "\u00A0" : letter}
            </span>
          ))}
        </div>

        {/* Stats */}
        <div className="flex flex-col md:flex-row gap-12 text-center mb-20 z-10">
          {[
            { number: 98, symbol: "%", label: "Client Satisfaction" },
            { number: 120, symbol: "+", label: "Projects Delivered" },
            { number: 24, symbol: "/7", label: "Support Available" }
          ].map((item, index) => (
            <div
              key={index}
              ref={(el) => { statsRef.current[index] = el }}
              className="px-10 py-6 backdrop-blur-lg bg-white/5 border border-white/10 rounded-xl shadow-lg"
            >
              <h2 className="text-3xl font-semibold">
                <span className="count" data-symbol={item.symbol}>
                  {item.number}
                </span>
              
              </h2>
              <p className="text-gray-400 mt-2 text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* Moving Object */}
        <img
          ref={imageRef}
          src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d"
          alt="visual"
         className="absolute bottom-10 left-0 w-[450px] transform-gpu will-change-transform rounded-2xl shadow-[0_40px_80px_rgba(0,0,0,0.6)]"
          style={{ transformStyle: "preserve-3d" }}
        />

      </section>

      {/* Scroll continuation */}
      <section className="h-screen bg-gradient-to-b from-black to-gray-900 flex items-center justify-center">
        <h2 className="text-3xl text-gray-400">
          Next Section
        </h2>
      </section>

    </main>
  )
}