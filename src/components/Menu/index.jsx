import styles from './styles.module.css'

import { House, Timer, Gear, Sun } from 'phosphor-react'

export function Menu() {
  return (
    <nav className={styles.menu}>
      <a href="#"><House size={24} /></a>
      <a href="#"><Timer size={24} /></a>
      <a href="#"><Gear size={24} /></a>
      <a href="#"><Sun size={24} /></a>
    </nav>
  )
}