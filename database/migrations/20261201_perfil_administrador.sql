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
