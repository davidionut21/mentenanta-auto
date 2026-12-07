SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS mentenanta
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
USE mentenanta;

DROP TABLE IF EXISTS operatiuni;
DROP TABLE IF EXISTS categorii;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categorii (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE operatiuni (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  categorie_id INT UNSIGNED NULL,
  operation VARCHAR(100) NOT NULL,
  description VARCHAR(500) NULL,
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  type ENUM('maintenance', 'repair', 'inspection') NOT NULL DEFAULT 'maintenance',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_operatiuni_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_operatiuni_categorie
    FOREIGN KEY (categorie_id) REFERENCES categorii (id) ON DELETE SET NULL,
  INDEX idx_operatiuni_user (user_id)
);

INSERT INTO categorii (id, nume) VALUES
  (1, 'Motor'),
  (2, 'Frâne'),
  (3, 'Anvelope'),
  (4, 'Sistem electric');

INSERT INTO users (id, nume, email, parola_hash) VALUES
  (1, 'Ana Demo', 'ana@mentenanta.local',
   '$2b$10$InCHD3PsQ4rFM2h0a21B0.MuYdDo3phs4/rWRB9EYyWq1FulOD8EW'),
  (2, 'Bogdan Demo', 'bogdan@mentenanta.local',
   '$2b$10$InCHD3PsQ4rFM2h0a21B0.MuYdDo3phs4/rWRB9EYyWq1FulOD8EW');

INSERT INTO operatiuni (user_id, categorie_id, operation, description, completed, type) VALUES
  (1, 1, 'Schimb ulei motor',
     'Înlocuirea uleiului de motor pentru întreținerea periodică.', TRUE, 'maintenance'),
  (1, 2, 'Schimb plăcuțe frână față',
     'Înlocuirea plăcuțelor de frână de pe puntea din față.', FALSE, 'repair'),
  (1, 3, 'Verificare presiune anvelope',
     'Verificarea presiunii anvelopelor și corectarea valorilor, dacă este cazul.', FALSE, 'inspection'),
  (2, 1, 'Schimb filtru de aer',
     'Înlocuirea filtrului de aer al motorului.', FALSE, 'maintenance'),
  (2, 4, 'Verificare sistem electric',
     'Controlul conexiunilor și al principalelor componente electrice.', TRUE, 'inspection'),
  (2, NULL, 'Spălare și curățare interior',
     NULL, FALSE, 'maintenance');
