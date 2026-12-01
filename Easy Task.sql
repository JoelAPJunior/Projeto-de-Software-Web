
CREATE DATABASE IF NOT EXISTS easy_tasks
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE easy_tasks;

-- =====================================
-- 1. TABELA DE USUARIOS
-- =====================================

CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL,
    data_cadastro DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- =====================================
-- 2. TABELA DE PROJETOS
-- =====================================

CREATE TABLE projetos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    descricao TEXT,
    data_inicio DATE,
    data_fim DATE,
    status ENUM('Planejamento', 'Em andamento', 'Concluido')
        DEFAULT 'Planejamento',
    usuario_id INT NOT NULL,
    data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_projeto_usuario
        FOREIGN KEY (usuario_id)
        REFERENCES usuarios(id)
);

-- =====================================
-- 3. PARTICIPACAO DOS USUARIOS
-- =====================================

CREATE TABLE participacoes_projeto (
    usuario_id INT NOT NULL,
    projeto_id INT NOT NULL,
    papel ENUM('Administrador', 'Colaborador')
        DEFAULT 'Colaborador',
    data_entrada DATETIME DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (usuario_id, projeto_id),

    FOREIGN KEY (usuario_id)
        REFERENCES usuarios(id)
        ON DELETE CASCADE,

    FOREIGN KEY (projeto_id)
        REFERENCES projetos(id)
        ON DELETE CASCADE
);

-- =====================================
-- 4. TABELA DE TAREFAS
-- =====================================

CREATE TABLE tarefas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    descricao TEXT,
    prioridade ENUM('Baixa', 'Media', 'Alta')
        DEFAULT 'Media',
    status ENUM('Pendente', 'Em andamento', 'Concluida')
        DEFAULT 'Pendente',
    data_inicio DATE,
    data_entrega DATE,
    projeto_id INT NOT NULL,
    usuario_id INT NOT NULL,
    data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (projeto_id)
        REFERENCES projetos(id)
        ON DELETE CASCADE,

    FOREIGN KEY (usuario_id)
        REFERENCES usuarios(id)
);

-- =====================================
-- 5. TABELA DE CATEGORIAS
-- =====================================

CREATE TABLE categorias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(80) NOT NULL,
    descricao VARCHAR(255)
);

-- =====================================
-- 6. RELACIONAMENTO TAREFAS E CATEGORIAS
-- =====================================

CREATE TABLE tarefas_categorias (
    tarefa_id INT NOT NULL,
    categoria_id INT NOT NULL,

    PRIMARY KEY (tarefa_id, categoria_id),

    FOREIGN KEY (tarefa_id)
        REFERENCES tarefas(id)
        ON DELETE CASCADE,

    FOREIGN KEY (categoria_id)
        REFERENCES categorias(id)
        ON DELETE CASCADE
);

-- =====================================
-- 7. TABELA DE COMENTARIOS
-- =====================================

CREATE TABLE comentarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    texto TEXT NOT NULL,
    data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP,
    tarefa_id INT NOT NULL,
    usuario_id INT NOT NULL,

    FOREIGN KEY (tarefa_id)
        REFERENCES tarefas(id)
        ON DELETE CASCADE,

    FOREIGN KEY (usuario_id)
        REFERENCES usuarios(id)
);

-- =====================================
-- FIM DA CRIACAO DO BANCO
-- =====================================
INSERT INTO usuarios (nome, email, senha)
VALUES ('Administrador', 'admin@easytasks.com', '123456');

INSERT INTO projetos (nome, descricao, status, usuario_id)
VALUES (
    'Projeto de Teste',
    'Projeto inicial do EASY TASKS',
    'Em andamento',
    1
);

SELECT * FROM tarefas;
SELECT * FROM usuarios;
SELECT * FROM projetos;
USE easy_tasks;

DESCRIBE categorias;

DESCRIBE tarefas_categorias;

SELECT * FROM categorias;

SELECT * FROM tarefas_categorias;
USE easy_tasks;

SELECT id, nome FROM usuarios;

ALTER TABLE usuarios
ADD COLUMN eh_admin TINYINT(1) NOT NULL DEFAULT 0;

UPDATE usuarios
SET eh_admin = 1
WHERE id IN (
  SELECT usuario_id
  FROM (
    SELECT DISTINCT usuario_id
    FROM participacoes_projeto
    WHERE papel = 'Administrador'
  ) AS administradores_de_projeto
);