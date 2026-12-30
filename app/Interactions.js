'use client'

import { useEffect } from 'react'
import { mountPortfolio } from './mount'

export default function Interactions() {
  useEffect(mountPortfolio, [])
  return null
}
