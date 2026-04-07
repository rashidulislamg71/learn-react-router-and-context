import React from 'react'
import Father from './Father'
import Uncle from './Uncle';
import Aunt from './Aunt';

function Grandpa() {
  return (
    <div>
      <h3>Grandpa</h3>
        <Father />
        <Uncle />
        <Aunt />
    </div>
  )
}

export default Grandpa