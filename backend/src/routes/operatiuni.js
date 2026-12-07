import { Router } from "express";
import { pool } from "../db.js";
import {
    parseId,
    valideazaOperatiune
} from "../validation.js";

const router = Router();

const DEMO_USER_ID = 1;

const SELECT_OPERATIUNE = `
    SELECT o.id, o.operation, o.description, o.completed, o.type,
           o.categorie_id, c.nume AS categorie_nume, o.created_at
    FROM operatiuni o
    LEFT JOIN categorii c ON c.id = o.categorie_id
`;

function mapOperatiune(row) {
    return { ...row, completed: Boolean(row.completed) };
}

async function getOperatiune(id, userId) {
    const [rows] = await pool.query(
        `${SELECT_OPERATIUNE} WHERE o.id = ? AND o.user_id = ?`,
        [id, userId]
    );

    return rows.length ? mapOperatiune(rows[0]) : null;
}

async function loadOperatiune(req, res) {
    const id = parseId(req.params.id);

    if (id === null) {
        res.status(400).json({
            error: "ID-ul operațiunii este invalid."
        });

        return null;
    }

    const operatiune = await getOperatiune(id, DEMO_USER_ID);

    if (!operatiune) {
        res.status(404).json({
            error: "Operațiunea nu există."
        });

        return null;
    }

    return operatiune;
}

router.get("/", async (req, res) => {
    const [rows] = await pool.query(
        `${SELECT_OPERATIUNE}
         WHERE o.user_id = ?
         ORDER BY o.completed ASC, o.created_at DESC, o.id DESC`,
        [DEMO_USER_ID]
    );

    res.status(200).json(rows.map(mapOperatiune));
});

router.get("/:id", async (req, res) => {
    const operatiune = await loadOperatiune(req, res);

    if (operatiune) {
        res.status(200).json(operatiune);
    }
});

router.post("/", async (req, res) => {
    const { erori, date } = valideazaOperatiune(req.body ?? {});

    if (erori.length > 0) {
        return res.status(400).json({
            error: erori.join("; ")
        });
    }

    const [result] = await pool.query(
        `INSERT INTO operatiuni
            (user_id, categorie_id, operation, description, completed, type)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [
            DEMO_USER_ID,
            date.categorie_id,
            date.operation,
            date.description,
            date.completed,
            date.type
        ]
    );

    res.status(201).json(
        await getOperatiune(result.insertId, DEMO_USER_ID)
    );
});

router.patch("/:id", async (req, res) => {
    const operatiune = await loadOperatiune(req, res);

    if (!operatiune) return;

    const { erori, date } = valideazaOperatiune(
        req.body ?? {},
        { partial: true }
    );

    if (erori.length > 0) {
        return res.status(400).json({
            error: erori.join("; ")
        });
    }

    const coloane = Object.keys(date);

    if (coloane.length === 0) {
        return res.status(400).json({
            error: "Nu există nimic de actualizat."
        });
    }

    const set = coloane.map((col) => `${col} = ?`).join(", ");

    await pool.query(
        `UPDATE operatiuni SET ${set} WHERE id = ? AND user_id = ?`,
        [...coloane.map((col) => date[col]), operatiune.id, DEMO_USER_ID]
    );

    res.status(200).json(
        await getOperatiune(operatiune.id, DEMO_USER_ID)
    );
});

router.delete("/:id", async (req, res) => {
    const operatiune = await loadOperatiune(req, res);

    if (!operatiune) return;

    await pool.query(
        "DELETE FROM operatiuni WHERE id = ? AND user_id = ?",
        [operatiune.id, DEMO_USER_ID]
    );

    res.status(204).end();
});

export default router;