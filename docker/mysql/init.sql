CREATE DATABASE IF NOT EXISTS suculento_envio
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;
USE suculento_envio;

-- =============================================
-- TABLAS DE REFERENCIA (sin dependencias)
-- =============================================

CREATE TABLE IF NOT EXISTS TIPO_DOCUMENTO_IDENTIDAD (
    ID_DOCUMENTO_IDENTIDAD INTEGER NOT NULL AUTO_INCREMENT,
    NOMBRE VARCHAR(255) NOT NULL,
    ABREVIATURA VARCHAR(5) NOT NULL,
    PRIMARY KEY (ID_DOCUMENTO_IDENTIDAD)
);

CREATE TABLE IF NOT EXISTS CARGO (
    ID_CARGO INTEGER NOT NULL AUTO_INCREMENT,
    NOMBRE_CARGO VARCHAR(255) NOT NULL,
    PRIMARY KEY (ID_CARGO)
);

-- =============================================
-- SISTEMA RBAC: PERFILES, MODULOS, FUNCIONALIDADES Y PERMISOS
-- =============================================

-- Perfiles/Roles del sistema (ej: Administrador, Vendedor, Almacenero)
CREATE TABLE IF NOT EXISTS PERFIL (
    ID_PERFIL INTEGER NOT NULL AUTO_INCREMENT,
    NOMBRE_PERFIL VARCHAR(255) NOT NULL,
    DESCRIPCION VARCHAR(500),
    ESTADO VARCHAR(50) NOT NULL DEFAULT 'ACTIVO',
    PRIMARY KEY (ID_PERFIL)
);

-- Modulos del sistema (agrupacion de funcionalidades)
CREATE TABLE IF NOT EXISTS MODULO (
    ID_MODULO INTEGER NOT NULL AUTO_INCREMENT,
    NOMBRE VARCHAR(255) NOT NULL,
    DESCRIPCION VARCHAR(500),
    ICONO VARCHAR(100),
    ORDEN INTEGER NOT NULL DEFAULT 0,
    ESTADO VARCHAR(50) NOT NULL DEFAULT 'ACTIVO',
    PRIMARY KEY (ID_MODULO)
);

-- Funcionalidades especificas dentro de cada modulo
CREATE TABLE IF NOT EXISTS FUNCIONALIDAD (
    ID_FUNCIONALIDAD INTEGER NOT NULL AUTO_INCREMENT,
    ID_MODULO INTEGER NOT NULL,
    NOMBRE VARCHAR(255) NOT NULL,
    DESCRIPCION VARCHAR(500),
    RUTA VARCHAR(255),
    ORDEN INTEGER NOT NULL DEFAULT 0,
    ESTADO VARCHAR(50) NOT NULL DEFAULT 'ACTIVO',
    PRIMARY KEY (ID_FUNCIONALIDAD),
    FOREIGN KEY (ID_MODULO) REFERENCES MODULO(ID_MODULO)
        ON UPDATE CASCADE ON DELETE CASCADE
);

-- Permisos CRUD por funcionalidad por perfil (tabla pivote N:M)
CREATE TABLE IF NOT EXISTS PERFIL_FUNCIONALIDAD (
    ID_PERFIL_FUNCIONALIDAD INTEGER NOT NULL AUTO_INCREMENT,
    ID_PERFIL INTEGER NOT NULL,
    ID_FUNCIONALIDAD INTEGER NOT NULL,
    PUEDE_CREAR TINYINT(1) NOT NULL DEFAULT 0,
    PUEDE_LEER TINYINT(1) NOT NULL DEFAULT 0,
    PUEDE_ACTUALIZAR TINYINT(1) NOT NULL DEFAULT 0,
    PUEDE_ELIMINAR TINYINT(1) NOT NULL DEFAULT 0,
    PRIMARY KEY (ID_PERFIL_FUNCIONALIDAD),
    UNIQUE KEY UQ_PERFIL_FUNC (ID_PERFIL, ID_FUNCIONALIDAD),
    FOREIGN KEY (ID_PERFIL) REFERENCES PERFIL(ID_PERFIL)
        ON UPDATE CASCADE ON DELETE CASCADE,
    FOREIGN KEY (ID_FUNCIONALIDAD) REFERENCES FUNCIONALIDAD(ID_FUNCIONALIDAD)
        ON UPDATE CASCADE ON DELETE CASCADE
);

-- =============================================
-- TABLA MAESTRA DE PROVEEDORES
-- =============================================

CREATE TABLE IF NOT EXISTS MAESTRO_PROVEEDOR (
    ID_PROVEEDOR INTEGER NOT NULL AUTO_INCREMENT,
    NOMBRE_EMPRESA VARCHAR(255) NOT NULL,
    NOMBRE_CONTACTO VARCHAR(255),
    DIRECCION VARCHAR(255),
    TELEFONO VARCHAR(255) NOT NULL,
    CORREO VARCHAR(300),
    ID_DOCUMENTO INTEGER NOT NULL,
    NUMERO_DOCUMENTO VARCHAR(255) NOT NULL,
    ESTADO VARCHAR(50) NOT NULL DEFAULT 'ACTIVO',
    PRIMARY KEY (ID_PROVEEDOR),
    FOREIGN KEY (ID_DOCUMENTO) REFERENCES TIPO_DOCUMENTO_IDENTIDAD(ID_DOCUMENTO_IDENTIDAD)
        ON UPDATE CASCADE ON DELETE RESTRICT
);

-- =============================================
-- INVENTARIO DE PLANTAS (relacionado con PROVEEDOR)
-- =============================================

CREATE TABLE IF NOT EXISTS INVENTARIO_PLANTAS (
    ID_PLANTA INTEGER NOT NULL AUTO_INCREMENT,
    NOMBRE_COMUN VARCHAR(255) NOT NULL,
    NOMBRE_CIENTIFICO VARCHAR(255),
    TIPO VARCHAR(255),
    PRECIO DECIMAL(10,2) NOT NULL,
    STOCK INTEGER NOT NULL DEFAULT 0,
    STOCK_MINIMO INTEGER NOT NULL DEFAULT 0,
    DESCRIPCION TEXT,
    CUIDADOS TEXT,
    FECHA_INGRESO DATE NOT NULL,
    ID_PROVEEDOR INTEGER,
    PRIMARY KEY (ID_PLANTA),
    FOREIGN KEY (ID_PROVEEDOR) REFERENCES MAESTRO_PROVEEDOR(ID_PROVEEDOR)
        ON UPDATE CASCADE ON DELETE SET NULL
);

-- =============================================
-- TABLAS MAESTRAS (dependen de TIPO_DOCUMENTO, CARGO y PERFIL)
-- =============================================

CREATE TABLE IF NOT EXISTS MAESTRO_EMPLEADO (
    ID_EMPLEADO INTEGER NOT NULL AUTO_INCREMENT,
    USUARIO VARCHAR(255) NOT NULL UNIQUE,
    PASSWORD VARCHAR(255) NOT NULL,
    NOMBRE VARCHAR(255) NOT NULL,
    SEGUNDO_NOMBRE VARCHAR(255),
    APELLIDO VARCHAR(255) NOT NULL,
    SEGUNDO_APELLIDO VARCHAR(255),
    ID_CARGO INTEGER NOT NULL,
    ID_PERFIL INTEGER NOT NULL,
    CORREO VARCHAR(300),
    TELEFONO VARCHAR(255) NOT NULL,
    ID_DOCUMENTO INTEGER NOT NULL,
    NUMERO_DOCUMENTO VARCHAR(255) NOT NULL,
    FECHA_CONTRATACION DATE NOT NULL,
    ESTADO VARCHAR(50) NOT NULL DEFAULT 'ACTIVO',
    PRIMARY KEY (ID_EMPLEADO),
    FOREIGN KEY (ID_CARGO) REFERENCES CARGO(ID_CARGO)
        ON UPDATE CASCADE ON DELETE RESTRICT,
    FOREIGN KEY (ID_PERFIL) REFERENCES PERFIL(ID_PERFIL)
        ON UPDATE CASCADE ON DELETE RESTRICT,
    FOREIGN KEY (ID_DOCUMENTO) REFERENCES TIPO_DOCUMENTO_IDENTIDAD(ID_DOCUMENTO_IDENTIDAD)
        ON UPDATE CASCADE ON DELETE RESTRICT
) COMMENT='tabla maestra de los empleados de la aplicacion';

CREATE TABLE IF NOT EXISTS MAESTRO_CLIENTE (
    ID_CLIENTE INTEGER NOT NULL AUTO_INCREMENT,
    NOMBRE VARCHAR(255) NOT NULL,
    SEGUNDO_NOMBRE VARCHAR(255),
    APELLIDO VARCHAR(255) NOT NULL,
    SEGUNDO_APELLIDO VARCHAR(255),
    ID_DOCUMENTO INTEGER NOT NULL,
    NUMERO_DOCUMENTO VARCHAR(255) NOT NULL,
    DIRECCION VARCHAR(255) NOT NULL,
    TELEFONO_CONTACTO VARCHAR(255) NOT NULL,
    CORREO VARCHAR(255),
    PRIMARY KEY (ID_CLIENTE),
    FOREIGN KEY (ID_DOCUMENTO) REFERENCES TIPO_DOCUMENTO_IDENTIDAD(ID_DOCUMENTO_IDENTIDAD)
        ON UPDATE CASCADE ON DELETE RESTRICT
);

-- =============================================
-- TABLAS DE VENTAS
-- =============================================

CREATE TABLE IF NOT EXISTS MAESTRO_VENTA (
    ID_VENTA INTEGER NOT NULL AUTO_INCREMENT,
    ID_CLIENTE INTEGER NOT NULL,
    ID_EMPLEADO INTEGER NOT NULL,
    FECHA_VENTA DATE NOT NULL,
    TOTAL DECIMAL(10,2) NOT NULL,
    METODO_PAGO VARCHAR(255) NOT NULL,
    ESTADO VARCHAR(255) NOT NULL,
    PRIMARY KEY (ID_VENTA),
    FOREIGN KEY (ID_CLIENTE) REFERENCES MAESTRO_CLIENTE(ID_CLIENTE)
        ON UPDATE CASCADE ON DELETE RESTRICT,
    FOREIGN KEY (ID_EMPLEADO) REFERENCES MAESTRO_EMPLEADO(ID_EMPLEADO)
        ON UPDATE CASCADE ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS DETALLE_VENTA (
    ID_DETALLE_VENTA INTEGER NOT NULL AUTO_INCREMENT,
    ID_VENTA INTEGER NOT NULL,
    ID_PLANTA INTEGER NOT NULL,
    CANTIDAD INTEGER NOT NULL,
    PRECIO_UNITARIO DECIMAL(10,2) NOT NULL,
    SUBTOTAL DECIMAL(10,2) NOT NULL,
    PRIMARY KEY (ID_DETALLE_VENTA),
    FOREIGN KEY (ID_VENTA) REFERENCES MAESTRO_VENTA(ID_VENTA)
        ON UPDATE CASCADE ON DELETE CASCADE,
    FOREIGN KEY (ID_PLANTA) REFERENCES INVENTARIO_PLANTAS(ID_PLANTA)
        ON UPDATE CASCADE ON DELETE RESTRICT
);

-- =============================================
-- AUDITORIA
-- =============================================

CREATE TABLE IF NOT EXISTS AUDITORIA (
    ID_AUDITORIA INTEGER NOT NULL AUTO_INCREMENT,
    ID_EMPLEADO INTEGER NOT NULL,
    ACCION VARCHAR(50) NOT NULL,
    TABLA_AFECTADA VARCHAR(255) NOT NULL,
    ID_REGISTRO_AFECTADO INTEGER,
    DETALLE TEXT,
    FECHA DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    IP_ORIGEN VARCHAR(45),
    PRIMARY KEY (ID_AUDITORIA),
    FOREIGN KEY (ID_EMPLEADO) REFERENCES MAESTRO_EMPLEADO(ID_EMPLEADO)
        ON UPDATE CASCADE ON DELETE RESTRICT
);

-- =============================================
-- INDICES
-- =============================================

CREATE INDEX IDX_EMPLEADO_PERFIL ON MAESTRO_EMPLEADO (ID_PERFIL);
CREATE INDEX IDX_CLIENTE_DOCUMENTO ON MAESTRO_CLIENTE (NUMERO_DOCUMENTO);
CREATE INDEX IDX_PROVEEDOR_NOMBRE ON MAESTRO_PROVEEDOR (NOMBRE_EMPRESA);
CREATE INDEX IDX_PLANTA_NOMBRE ON INVENTARIO_PLANTAS (NOMBRE_COMUN);
CREATE INDEX IDX_PLANTA_PROVEEDOR ON INVENTARIO_PLANTAS (ID_PROVEEDOR);
CREATE INDEX IDX_VENTA_FECHA ON MAESTRO_VENTA (FECHA_VENTA);
CREATE INDEX IDX_FUNCIONALIDAD_MODULO ON FUNCIONALIDAD (ID_MODULO);
CREATE INDEX IDX_AUDITORIA_EMPLEADO ON AUDITORIA (ID_EMPLEADO);
CREATE INDEX IDX_AUDITORIA_FECHA ON AUDITORIA (FECHA);

-- =============================================
-- DATOS INICIALES: MODULOS Y FUNCIONALIDADES
-- =============================================

-- Modulos del sistema
INSERT INTO MODULO (NOMBRE, DESCRIPCION, ORDEN) VALUES
('Inventario', 'Gestion del inventario de plantas', 1),
('Ventas', 'Gestion de ventas y facturacion', 2),
('Proveedores', 'Gestion de proveedores', 3),
('Empleados', 'Gestion del personal', 4),
('Clientes', 'Gestion de clientes', 5),
('Reportes', 'Reportes y estadisticas', 6),
('Configuracion', 'Configuracion del sistema, perfiles y permisos', 7);

-- Funcionalidades por modulo
-- Modulo 1: Inventario
INSERT INTO FUNCIONALIDAD (ID_MODULO, NOMBRE, DESCRIPCION, RUTA, ORDEN) VALUES
(1, 'Listado de Plantas', 'Ver catalogo completo de plantas', '/inventario/plantas', 1),
(1, 'Registro de Plantas', 'Agregar nuevas plantas al inventario', '/inventario/plantas/nuevo', 2),
(1, 'Control de Stock', 'Gestionar entradas y salidas de stock', '/inventario/stock', 3);

-- Modulo 2: Ventas
INSERT INTO FUNCIONALIDAD (ID_MODULO, NOMBRE, DESCRIPCION, RUTA, ORDEN) VALUES
(2, 'Listado de Ventas', 'Ver historial de ventas', '/ventas', 1),
(2, 'Registrar Venta', 'Crear nueva venta', '/ventas/nuevo', 2),
(2, 'Detalle de Venta', 'Ver detalle de una venta', '/ventas/detalle', 3);

-- Modulo 3: Proveedores
INSERT INTO FUNCIONALIDAD (ID_MODULO, NOMBRE, DESCRIPCION, RUTA, ORDEN) VALUES
(3, 'Listado de Proveedores', 'Ver todos los proveedores', '/proveedores', 1),
(3, 'Registro de Proveedores', 'Agregar nuevo proveedor', '/proveedores/nuevo', 2);

-- Modulo 4: Empleados
INSERT INTO FUNCIONALIDAD (ID_MODULO, NOMBRE, DESCRIPCION, RUTA, ORDEN) VALUES
(4, 'Listado de Empleados', 'Ver todos los empleados', '/empleados', 1),
(4, 'Registro de Empleados', 'Agregar nuevo empleado', '/empleados/nuevo', 2);

-- Modulo 5: Clientes
INSERT INTO FUNCIONALIDAD (ID_MODULO, NOMBRE, DESCRIPCION, RUTA, ORDEN) VALUES
(5, 'Listado de Clientes', 'Ver todos los clientes', '/clientes', 1),
(5, 'Registro de Clientes', 'Agregar nuevo cliente', '/clientes/nuevo', 2);

-- Modulo 6: Reportes
INSERT INTO FUNCIONALIDAD (ID_MODULO, NOMBRE, DESCRIPCION, RUTA, ORDEN) VALUES
(6, 'Reporte de Ventas', 'Reporte de ventas por periodo', '/reportes/ventas', 1),
(6, 'Reporte de Inventario', 'Reporte de stock actual', '/reportes/inventario', 2),
(6, 'Reporte de Proveedores', 'Reporte de compras por proveedor', '/reportes/proveedores', 3);

-- Modulo 7: Configuracion
INSERT INTO FUNCIONALIDAD (ID_MODULO, NOMBRE, DESCRIPCION, RUTA, ORDEN) VALUES
(7, 'Gestion de Perfiles', 'Administrar roles y perfiles', '/configuracion/perfiles', 1),
(7, 'Asignacion de Permisos', 'Configurar permisos por perfil', '/configuracion/permisos', 2),
(7, 'Auditoria', 'Ver log de auditoria del sistema', '/configuracion/auditoria', 3);

-- Perfiles base del sistema
INSERT INTO PERFIL (NOMBRE_PERFIL, DESCRIPCION) VALUES
('Administrador', 'Acceso total al sistema'),
('Vendedor', 'Acceso a ventas y consulta de inventario'),
('Almacenero', 'Acceso a inventario y proveedores');

-- Permisos del Administrador (ID_PERFIL=1): acceso total CRUD a todas las funcionalidades
INSERT INTO PERFIL_FUNCIONALIDAD (ID_PERFIL, ID_FUNCIONALIDAD, PUEDE_CREAR, PUEDE_LEER, PUEDE_ACTUALIZAR, PUEDE_ELIMINAR) VALUES
(1, 1, 1, 1, 1, 1),  -- Listado de Plantas
(1, 2, 1, 1, 1, 1),  -- Registro de Plantas
(1, 3, 1, 1, 1, 1),  -- Control de Stock
(1, 4, 1, 1, 1, 1),  -- Listado de Ventas
(1, 5, 1, 1, 1, 1),  -- Registrar Venta
(1, 6, 1, 1, 1, 1),  -- Detalle de Venta
(1, 7, 1, 1, 1, 1),  -- Listado de Proveedores
(1, 8, 1, 1, 1, 1),  -- Registro de Proveedores
(1, 9, 1, 1, 1, 1),  -- Listado de Empleados
(1, 10, 1, 1, 1, 1), -- Registro de Empleados
(1, 11, 1, 1, 1, 1), -- Listado de Clientes
(1, 12, 1, 1, 1, 1), -- Registro de Clientes
(1, 13, 1, 1, 1, 1), -- Reporte de Ventas
(1, 14, 1, 1, 1, 1), -- Reporte de Inventario
(1, 15, 1, 1, 1, 1), -- Reporte de Proveedores
(1, 16, 1, 1, 1, 1), -- Gestion de Perfiles
(1, 17, 1, 1, 1, 1), -- Asignacion de Permisos
(1, 18, 1, 1, 1, 1); -- Auditoria

-- Permisos del Vendedor (ID_PERFIL=2): ventas CRUD, inventario/clientes solo lectura
INSERT INTO PERFIL_FUNCIONALIDAD (ID_PERFIL, ID_FUNCIONALIDAD, PUEDE_CREAR, PUEDE_LEER, PUEDE_ACTUALIZAR, PUEDE_ELIMINAR) VALUES
(2, 1, 0, 1, 0, 0),  -- Listado de Plantas (solo leer)
(2, 4, 0, 1, 0, 0),  -- Listado de Ventas
(2, 5, 1, 1, 1, 0),  -- Registrar Venta (crear, leer, actualizar)
(2, 6, 0, 1, 0, 0),  -- Detalle de Venta (solo leer)
(2, 11, 1, 1, 1, 0), -- Listado de Clientes (crear, leer, actualizar)
(2, 12, 1, 1, 1, 0), -- Registro de Clientes
(2, 13, 0, 1, 0, 0); -- Reporte de Ventas (solo leer)

-- Permisos del Almacenero (ID_PERFIL=3): inventario y proveedores CRUD, reportes lectura
INSERT INTO PERFIL_FUNCIONALIDAD (ID_PERFIL, ID_FUNCIONALIDAD, PUEDE_CREAR, PUEDE_LEER, PUEDE_ACTUALIZAR, PUEDE_ELIMINAR) VALUES
(3, 1, 0, 1, 0, 0),  -- Listado de Plantas (solo leer)
(3, 2, 1, 1, 1, 0),  -- Registro de Plantas (crear, leer, actualizar)
(3, 3, 1, 1, 1, 0),  -- Control de Stock (crear, leer, actualizar)
(3, 7, 0, 1, 0, 0),  -- Listado de Proveedores (solo leer)
(3, 8, 1, 1, 1, 0),  -- Registro de Proveedores (crear, leer, actualizar)
(3, 14, 0, 1, 0, 0), -- Reporte de Inventario (solo leer)
(3, 15, 0, 1, 0, 0); -- Reporte de Proveedores (solo leer)

-- =============================================
-- DATOS INICIALES: TIPOS DE DOCUMENTO
-- =============================================

INSERT INTO TIPO_DOCUMENTO_IDENTIDAD (NOMBRE, ABREVIATURA) VALUES
('Cédula de Ciudadanía',    'CC'),
('Cédula de Extranjería',   'CE'),
('Tarjeta de Identidad',    'TI'),
('NIT',                     'NIT'),
('Pasaporte',               'PP'),
('Registro Civil',          'RC');

-- =============================================
-- DATOS INICIALES: CARGOS
-- =============================================

INSERT INTO CARGO (NOMBRE_CARGO) VALUES
('Gerente General'),
('Administrador de Sistema'),
('Jefe de Ventas'),
('Vendedor'),
('Almacenero'),
('Auxiliar de Inventario');

-- =============================================
-- USUARIO ADMINISTRADOR INICIAL
-- Credenciales: usuario=admin / contraseña=admin123
-- La contraseña se hashea automáticamente en el primer login.
-- IMPORTANTE: Cambiar la contraseña al ingresar por primera vez.
-- =============================================

INSERT INTO MAESTRO_EMPLEADO (
    USUARIO, PASSWORD,
    NOMBRE, APELLIDO,
    ID_CARGO, ID_PERFIL,
    TELEFONO,
    ID_DOCUMENTO, NUMERO_DOCUMENTO,
    FECHA_CONTRATACION, ESTADO
) VALUES (
    'admin', 'admin123',
    'Administrador', 'Sistema',
    2, 1,
    '0000000000',
    2, '000000000',
    CURDATE(), 'ACTIVO'
);

-- =============================================
-- DATOS DE EJEMPLO: PROVEEDORES Y PLANTAS
-- =============================================

INSERT INTO MAESTRO_PROVEEDOR (NOMBRE_EMPRESA, NOMBRE_CONTACTO, TELEFONO, CORREO, ID_DOCUMENTO, NUMERO_DOCUMENTO, ESTADO) VALUES
('Vivero El Vergel',     'María García',   '3101234567', 'elvergel@email.com',    2, '900111222', 'ACTIVO'),
('Plantas & Más',        'Carlos Ruiz',    '3209876543', 'plantasymas@email.com', 2, '900333444', 'ACTIVO'),
('Suculentas Colombia',  'Ana Martínez',   '3154567890', 'suculentas@email.com',  2, '900555666', 'ACTIVO');

INSERT INTO INVENTARIO_PLANTAS (NOMBRE_COMUN, NOMBRE_CIENTIFICO, TIPO, PRECIO, STOCK, STOCK_MINIMO, DESCRIPCION, FECHA_INGRESO, ID_PROVEEDOR) VALUES
('Echeveria',        'Echeveria elegans',    'Suculenta',  15000,  50, 10, 'Suculenta de roseta compacta con hojas verde-azuladas',       CURDATE(), 1),
('Cactus Saguaro',   'Carnegiea gigantea',   'Cactus',     25000,  30,  5, 'Cactus columnar icónico del desierto',                        CURDATE(), 1),
('Aloe Vera',        'Aloe barbadensis',     'Suculenta',  12000,  80, 15, 'Planta medicinal con gel de múltiples usos',                  CURDATE(), 2),
('Sedum',            'Sedum morganianum',    'Suculenta',   8000,   3,  5, 'Planta colgante con hojas en forma de lágrima — stock bajo',  CURDATE(), 2),
('Cactus Erizo',     'Echinocereus triglochidiatus', 'Cactus', 18000, 25, 5, 'Cactus de flores rojas espectaculares',                  CURDATE(), 3),
('Haworthia',        'Haworthia attenuata',  'Suculenta',  10000,  45, 10, 'Suculenta de interior con hojas listadas en blanco',          CURDATE(), 3),
('Peyote',           'Lophophora williamsii','Cactus',     35000,   2,  5, 'Cactus ornamental de crecimiento muy lento — stock crítico',  CURDATE(), 1);
