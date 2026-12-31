import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Card from './Card'
import CardList from './CardList'
import 'tachyons'
import './index.css'
import { robots } from './robots'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CardList robots={robots} />
  </StrictMode>,
)
