USE [master]
GO

/****** Removidas las rutas de Windows para que Docker asigne las de Linux automáticamente ******/
CREATE DATABASE [SecurityEz]
GO

ALTER DATABASE [SecurityEz] SET COMPATIBILITY_LEVEL = 160
GO

USE [SecurityEz]
GO

/****** Tabla: Categoria ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[Categoria](
	[IdCategoria] [int] IDENTITY(1,1) NOT NULL,
	[Nombre] [varchar](100) NOT NULL,
	[Imagen] [varchar](300) NOT NULL,
PRIMARY KEY CLUSTERED ([IdCategoria] ASC)
) ON [PRIMARY]
GO

ALTER TABLE [dbo].[Categoria] ADD DEFAULT ('') FOR [Imagen]
GO

/****** Tabla: Proveedor ******/
CREATE TABLE [dbo].[Proveedor](
	[IdProveedor] [int] IDENTITY(1,1) NOT NULL,
	[Nombre] [varchar](100) NOT NULL,
	[Direccion] [varchar](150) NULL,
	[Telefono] [bigint] NULL,
PRIMARY KEY CLUSTERED ([IdProveedor] ASC)
) ON [PRIMARY]
GO

/****** Tabla: Usuario ******/
CREATE TABLE [dbo].[Usuario](
	[IdUsuario] [int] IDENTITY(1,1) NOT NULL,
	[Nombre] [varchar](100) NOT NULL,
	[Direccion] [varchar](150) NULL,
	[Telefono] [bigint] NULL,
	[Usuario] [varchar](50) NOT NULL,
	[Contrasena] [varchar](255) NOT NULL,
	[TipoUsuario] [varchar](20) NOT NULL,
PRIMARY KEY CLUSTERED ([IdUsuario] ASC),
UNIQUE NONCLUSTERED ([Usuario] ASC)
) ON [PRIMARY]
GO

ALTER TABLE [dbo].[Usuario] ADD CHECK (([TipoUsuario]='Cliente' OR [TipoUsuario]='Administrador'))
GO

/****** Tabla: Producto ******/
CREATE TABLE [dbo].[Producto](
	[IdProducto] [int] IDENTITY(1,1) NOT NULL,
	[IdProveedor] [int] NOT NULL,
	[IdCategoria] [int] NOT NULL,
	[Nombre] [varchar](100) NOT NULL,
	[Precio] [decimal](10, 2) NOT NULL,
	[Stock] [int] NOT NULL,
	[Imagen] [varchar](255) NULL,
	[Descripcion] [varchar](600) NOT NULL,
PRIMARY KEY CLUSTERED ([IdProducto] ASC)
) ON [PRIMARY]
GO

ALTER TABLE [dbo].[Producto] ADD DEFAULT ('Sin Descripción disponible') FOR [Descripcion]
GO

/****** Tabla: Pedido ******/
CREATE TABLE [dbo].[Pedido](
	[IdPedido] [int] IDENTITY(1,1) NOT NULL,
	[IdUsuario] [int] NOT NULL,
	[Fecha] [datetime] NOT NULL,
	[Total] [decimal](10, 2) NOT NULL,
PRIMARY KEY CLUSTERED ([IdPedido] ASC)
) ON [PRIMARY]
GO

/****** Tabla: DescripcionPedido ******/
CREATE TABLE [dbo].[DescripcionPedido](
	[IdDescripcionPedido] [int] IDENTITY(1,1) NOT NULL,
	[IdProducto] [int] NOT NULL,
	[IdPedido] [int] NOT NULL,
	[Cantidad] [int] NOT NULL,
	[Precio] [decimal](10, 2) NOT NULL,
	[MontoTotal] [decimal](10, 2) NOT NULL,
PRIMARY KEY CLUSTERED ([IdDescripcionPedido] ASC)
) ON [PRIMARY]
GO

/****** Tabla: Reserva ******/
CREATE TABLE [dbo].[Reserva](
	[IdReserva] [int] IDENTITY(1,1) NOT NULL,
	[IdUsuario] [int] NOT NULL,
	[Fecha] [datetime] NOT NULL,
	[Estado] [varchar](50) NOT NULL,
PRIMARY KEY CLUSTERED ([IdReserva] ASC)
) ON [PRIMARY]
GO

/****** Relaciones (Llaves Foráneas) ******/
ALTER TABLE [dbo].[DescripcionPedido] WITH CHECK ADD FOREIGN KEY([IdPedido]) REFERENCES [dbo].[Pedido] ([IdPedido])
GO
ALTER TABLE [dbo].[DescripcionPedido] WITH CHECK ADD FOREIGN KEY([IdProducto]) REFERENCES [dbo].[Producto] ([IdProducto])
GO
ALTER TABLE [dbo].[Pedido] WITH CHECK ADD FOREIGN KEY([IdUsuario]) REFERENCES [dbo].[Usuario] ([IdUsuario])
GO
ALTER TABLE [dbo].[Producto] WITH CHECK ADD FOREIGN KEY([IdCategoria]) REFERENCES [dbo].[Categoria] ([IdCategoria])
GO
ALTER TABLE [dbo].[Producto] WITH CHECK ADD FOREIGN KEY([IdProveedor]) REFERENCES [dbo].[Proveedor] ([IdProveedor])
GO
ALTER TABLE [dbo].[Reserva] WITH CHECK ADD FOREIGN KEY([IdUsuario]) REFERENCES [dbo].[Usuario] ([IdUsuario])
GO