import React, { useState, useEffect } from "react"
import { useTrail, useReducedMotion, animated } from "react-spring"

const items = [
  "Hi, I'm Luis.",
  "Senior Software Developer",
  "with 8 years of experience,",
  "building web & Roku apps.",
]
const config = { mass: 5, tension: 1000, friction: 250 }

const HeroTrail = () => {
  const [toggle, setToggle] = useState(false)

  const reducedMotion = useReducedMotion()

  useEffect(() => {
    setToggle(true)
  }, [])

  const trail = useTrail(items.length, {
    config,
    opacity: toggle ? 1 : 0,
    x: toggle ? 0 : 20,
    from: { opacity: 0, x: 20 },
    immediate: !!reducedMotion,
  })

  return (
    <div className="home__container">
      {trail.map(({ x, ...rest }, index) => (
        <animated.div
          key={items[index]}
          className={index === 0 ? "container__text" : "container__subtext"}
          style={{
            ...rest,
            transform: x.to((x) => `translate3d(0,${x}px,0)`),
          }}
        >
          {items[index]}
        </animated.div>
      ))}
    </div>
  )
}

export default HeroTrail
