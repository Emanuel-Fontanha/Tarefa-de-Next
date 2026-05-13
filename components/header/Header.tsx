import Link from 'next/link'
import styles from './header.module.css'

export default function Header() {
    return (
        <header className={styles.container}>

            <h1 className={styles.title}>
                Adote um Lobinho
            </h1>

            <nav className={styles.nav}>
                <Link
                    href="/"
                    className={styles.link}>
                    Home
                </Link>
                <Link
                    href="/lobos"
                    className={styles.link}>
                    Lobinhos
                </Link>
            </nav>
            
        </header>
    )
}
