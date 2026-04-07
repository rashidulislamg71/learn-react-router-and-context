import React from 'react'
import Brother from './Brother'
import Sister from './Sister'

function Father() {
  return (
    <div>
      <h2>Father</h2>
      <Brother />
      <Sister />
    </div>
  )
}

export default Father