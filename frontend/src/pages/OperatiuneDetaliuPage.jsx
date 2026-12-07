import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import OperatiuneForm from "../components/OperatiuneForm.jsx";
import {
    deleteOperatiune,
    fetchCategorii,
    fetchOperatiune,
    updateOperatiune
} from "../api.js";
import { ETICHETE_TIP } from "../constants.js";
import styles from "./OperatiuneDetaliuPage.module.css";

function Detaliu({ id }) {
    const navigate = useNavigate();
    const [operatiune, setOperatiune] = useState(null);
    const [categorii, setCategorii] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editare, setEditare] = useState(false);

    useEffect(() => {
        let ignore = false;

        Promise.all([fetchOperatiune(id), fetchCategorii()])
            .then(([dateOperatiune, dateCategorii]) => {
                if (!ignore) {
                    setOperatiune(dateOperatiune);
                    setCategorii(dateCategorii);
                }
            })
            .catch((err) => {
                if (!ignore) setError(err.message);
            })
            .finally(() => {
                if (!ignore) setLoading(false);
            });

        return () => {
            ignore = true;
        };
    }, [id]);

    async function handleSave(modificari) {
        const actualizata = await updateOperatiune(
            operatiune.id,
            modificari
        );

        setOperatiune(actualizata);
        setError(null);
        setEditare(false);
    }

    async function handleDelete() {
        if (!window.confirm(`Ștergi „${operatiune.operation}”?`)) return;

        try {
            await deleteOperatiune(operatiune.id);
            navigate("/");
        } catch (err) {
            setError(err.message);
        }
    }

    if (loading) {
        return (
            <p className="info" data-testid="loading">
                Se încarcă operațiunea...
            </p>
        );
    }

    if (!operatiune) {
        return (
            <section className={styles.detail}>
                <p className="error" data-testid="error">
                    Operațiunea nu a putut fi încărcată:{" "}
                    {error ?? "Nu există."}
                </p>

                <Link to="/" className={styles.back}>
                    Înapoi la operațiuni
                </Link>
            </section>
        );
    }

    return (
        <section className={styles.detail} data-testid="detail">
            <Link to="/" className={styles.back}>
                Înapoi la operațiuni
            </Link>

            <p className={styles.kicker}>
                FIȘĂ OPERAȚIUNE #{operatiune.id}
            </p>

            {editare ? (
                <>
                    <h2>Editează operațiunea</h2>

                    <OperatiuneForm
                        categorii={categorii}
                        initial={operatiune}
                        onSubmit={handleSave}
                        submitLabel="Salvează"
                        editare
                    />

                    <button
                        type="button"
                        className={styles.cancel}
                        onClick={() => setEditare(false)}
                    >
                        Renunță
                    </button>
                </>
            ) : (
                <>
                    <h2
                        className={operatiune.completed ? styles.done : undefined}
                        data-testid="detail-title"
                    >
                        {operatiune.operation}
                    </h2>

                    <dl className={styles.fields}>
                        <dt>Tip</dt>
                        <dd>
                            {ETICHETE_TIP[operatiune.type] ?? operatiune.type}
                        </dd>

                        <dt>Categorie</dt>
                        <dd>
                            {operatiune.categorie_nume ?? "Fără categorie"}
                        </dd>

                        <dt>Stare</dt>
                        <dd>
                            {operatiune.completed
                                ? "Efectuată"
                                : "În așteptare"}
                        </dd>

                        <dt>Identificator</dt>
                        <dd>{operatiune.id}</dd>

                        <dt>Înregistrată la</dt>
                        <dd>
                            {new Date(operatiune.created_at).toLocaleString("ro-RO")}
                        </dd>

                        <dt>Detalii</dt>
                        <dd>
                            {operatiune.description ||
                                "Nu există observații suplimentare."}
                        </dd>
                    </dl>

                    {error && (
                        <p className="error" data-testid="error">
                            {error}
                        </p>
                    )}

                    <div className={styles.actions}>
                        <button
                            type="button"
                            className={styles.editButton}
                            onClick={() => setEditare(true)}
                            data-testid="detail-edit"
                        >
                            Editează
                        </button>

                        <button
                            type="button"
                            className={styles.deleteButton}
                            onClick={handleDelete}
                            data-testid="detail-delete"
                        >
                            Șterge
                        </button>
                    </div>
                </>
            )}
        </section>
    );
}

export default function OperatiuneDetaliuPage() {
    const { id } = useParams();

    return <Detaliu key={id} id={id} />;
}