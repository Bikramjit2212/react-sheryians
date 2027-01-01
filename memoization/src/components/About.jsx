import React from 'react'

const About = () => {
  return (
    <div>
      about
    </div>
  )
}

export default React.memo(About)

// both the memoization works same for both Home & About
// but this is efficient way