import styles from "./PaginaInfo.module.css";

export default function DesprePage() {
    return (
        <section className={styles.panel}>
            <p className={styles.kicker}>DESPRE APLICAȚIE</p>

            <h2>Sistem de gestiune a mentenanței auto</h2>

            <p>
                Aplicația gestionează operațiunile de întreținere,
                reparație și inspecție ale unui autovehicul.
            </p>

            <p>
                Permite adăugarea, modificarea, schimbarea stării
                și ștergerea operațiunilor, cu salvare într-o bază de date.
            </p>

            <p>
                Tehnologii: HTML, CSS, JavaScript, React, Vite,
                React Router, Node.js, Express și MariaDB (Docker).
            </p>
        </section>
    );
}