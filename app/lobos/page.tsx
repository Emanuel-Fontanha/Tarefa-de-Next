import { Lobo } from "@/interfaces/lobos";
import styles from './page.module.css'
import Image from 'next/image'

async function coletarLobinhos(): Promise<Lobo[]> {
    const response = await fetch("http://localhost:3000/lobos.json")

    if (!response.ok) {
        throw new Error("Erro ao buscar lobos")
    }

    return response.json()
}

export default async function Lobos() {
    const lobinhos = await coletarLobinhos();

    return (
        <div className={styles.container}>

            <div className={styles.info}>
                <h1 className={styles.title}>Esses são nossos lobinhos</h1>
                <h2 className={styles.subtitle}>Escolha um e o adote!</h2>
            </div>

            <section className={styles.allWolfs}>
                {
                    lobinhos.map((lobo, index) => (

                        <div
                            key={index}
                            className={styles.wolfContainer}>

                            <Image
                                src={lobo.imagem}
                                className={styles.cover}
                                alt={"Um belo e adorável lobinho"}
                                width={200}
                                height={200}/>
                            
                            <section className={styles.subInfo}>
                                <p className={styles.name}>{lobo.nome}</p>
                                <p className={styles.age}>{lobo.idade} ano(s)</p>
                                <p className={styles.type}>{lobo.tipo}</p>
                            </section>

                        </div>
                    ))
                }
            </section>
        </div>
    )
}