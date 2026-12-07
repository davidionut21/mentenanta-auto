import { useState } from "react";
import { TIPURI } from "../constants.js";
import styles from "./OperatiuneForm.module.css";

const NUME_MAX = 100;
const DESCRIERE_MAX = 500;

const GOL = {
    operation: "",
    type: "maintenance",
    categorie_id: null,
    completed: false,
    description: ""
};

export default function OperatiuneForm({
    categorii = [],
    initial = GOL,
    onSubmit,
    submitLabel = "Adaugă operațiune",
    editare = false
}) {
    const [operation, setOperation] = useState(initial.operation);
    const [type, setType] = useState(initial.type);
    const [categorieId, setCategorieId] = useState(initial.categorie_id);
    const [completed, setCompleted] = useState(initial.completed);
    const [description, setDescription] = useState(
        initial.description ?? ""
    );
    const [eroare, setEroare] = useState("");
    const [trimite, setTrimite] = useState(false);

    function valideaza() {
        const nume = operation.trim();

        if (!nume) return "Numele operațiunii este obligatoriu.";

        if (nume.length > NUME_MAX) {
            return `Numele poate avea maximum ${NUME_MAX} de caractere.`;
        }

        if (!TIPURI.some((tip) => tip.value === type)) {
            return "Alege un tip valid.";
        }

        if (description.trim().length > DESCRIERE_MAX) {
            return `Descrierea poate avea maximum ${DESCRIERE_MAX} de caractere.`;
        }

        return "";
    }

    async function handleSubmit(e) {
        e.preventDefault();
        if (trimite) return;

        const mesaj = valideaza();

        if (mesaj) {
            setEroare(mesaj);
            return;
        }

        setEroare("");
        setTrimite(true);

        const date = {
            operation: operation.trim(),
            type,
            categorie_id: categorieId,
            completed
        };

        if (editare) {
            date.description = description.trim();
        }

        try {
            await onSubmit(date);

            if (!editare) {
                setOperation(GOL.operation);
                setType(GOL.type);
                setCategorieId(GOL.categorie_id);
                setCompleted(GOL.completed);
            }
        } catch (err) {
            setEroare(err.message);
        } finally {
            setTrimite(false);
        }
    }

    return (
        <form
            className={`${styles.form} ${editare ? styles.vertical : ""}`}
            onSubmit={handleSubmit}
            noValidate
            data-testid="form"
        >
            <label>
                Numele operațiunii
                <input
                    type="text"
                    value={operation}
                    onChange={(e) => setOperation(e.target.value)}
                    maxLength={NUME_MAX}
                    placeholder="Ex: Înlocuire baterie"
                    aria-invalid={Boolean(eroare)}
                    data-testid="form-title"
                />
            </label>

            <label>
                Tipul operațiunii
                <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    data-testid="form-type"
                >
                    {TIPURI.map((tip) => (
                        <option key={tip.value} value={tip.value}>
                            {tip.label}
                        </option>
                    ))}
                </select>
            </label>

            <label>
                Categorie
                <select
                    value={categorieId ?? ""}
                    onChange={(e) =>
                        setCategorieId(
                            e.target.value === ""
                                ? null
                                : Number(e.target.value)
                        )
                    }
                    data-testid="form-categorie_id"
                >
                    <option value="">Fără categorie</option>
                    {categorii.map((c) => (
                        <option key={c.id} value={c.id}>
                            {c.nume}
                        </option>
                    ))}
                </select>
            </label>

            {editare && (
                <>
                    <label>
                        Detalii
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            maxLength={DESCRIERE_MAX}
                            rows={3}
                            placeholder="Observații despre operațiune"
                            data-testid="form-description"
                        />
                    </label>

                    <label className={styles.checkbox}>
                        <input
                            type="checkbox"
                            checked={completed}
                            onChange={(e) => setCompleted(e.target.checked)}
                            data-testid="form-completed"
                        />
                        Efectuată
                    </label>
                </>
            )}

            {eroare && (
                <p className="error" data-testid="form-error">
                    {eroare}
                </p>
            )}

            <button
                className={styles.submit}
                type="submit"
                disabled={trimite}
                data-testid="form-submit"
            >
                {trimite ? "Se salvează..." : submitLabel}
            </button>
        </form>
    );
}