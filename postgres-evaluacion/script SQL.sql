CREATE TABLE proveedores (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nombre VARCHAR(80),
    ciudad VARCHAR(50),
    telefono VARCHAR(20)
);


INSERT INTO proveedores (nombre, ciudad, telefono)
VALUES
('Distribuidora Andina', 'Cuenca', '0991234567'),
('Comercial El Sol', 'Quito', '0987654321');


SELECT * FROM proveedores;

