import Link from 'next/link'
import styles from './not-found.module.css'

export default function NotFound() {
    return (
        <main className={styles.main}>
            <h1
                className={styles.title}>
                Erro 404 - Página não encontrada
            </h1>
            
            <p
                className={styles.message}>
                Desculpe, não encontramos a página que você buscou :(
            </p>
            
            <Link
                href="/"
                className={styles.link}>
                ← Voltar para Home
            </Link>
        </main>
    )
}
