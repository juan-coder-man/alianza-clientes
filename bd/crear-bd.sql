-- Crear la base de datos
CREATE DATABASE IF NOT EXISTS alianza_testtecnico;
USE alianza_testtecnico;

-- Crear la tabla de clientes
CREATE TABLE IF NOT EXISTS cliente (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  shared_key VARCHAR(50) NOT NULL,
  business_id VARCHAR(50) NOT NULL,
  e_mail VARCHAR(50) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  data_added DATE NOT NULL
);

-- Insertar datos de prueba
INSERT INTO cliente (shared_key, business_id, e_mail, phone, data_added) 
VALUES 
  ('jqutierrez', 'Juliana Gutierrez', 'jgutierrez@gmail.com', '3219876543', '2019-05-20'),
  ('mmartinez', 'Manuel Martínez', 'mmartinez@gmail.com', '3219876543', '2019-05-20'),
  ('aruiz', 'Ana Ruiz', 'aruiz@gmail.com', '3219876543', '2019-05-20'),
  ('ogarcia', 'Oscar Garcia', 'ogarcia@gmail.com', '3219876543', '2019-05-20'),
  ('tramos', 'Tania Ramos', 'tramos@gmail.com', '3219876543', '2019-05-20'),
  ('cariza', 'Carlos Ariza', 'cariza@gmail.com', '3219876543', '2019-05-20'),
  ('rvillaneda', 'Rodrigo Villaneda', 'rvillaneda@gmail.com', '3219876543', '2019-05-20'),
  ('mfonseca', 'Mauricio Fonseca', 'mfonseca@gmail.com', '3219876543', '2019-05-20'),
  ('jrondon', 'Juan Rondon', 'jroondon@gmail.com', '3219876543', '2019-05-20'),
  ('marias', 'Melissa Arias', 'marias@gmail.com', '3219876543', '2019-05-20'),
  ('carango', 'Carolina Arango', 'caroaran@gmail.com', '3219876543', '2019-05-20');
  
-- Ver tablas
SHOW TABLES;

-- Ver datos
SELECT * FROM cliente;
  
  