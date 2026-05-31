// =========================================
// IMPORTACIONES
// =========================================

import React, { useState } from "react";
import "../styles/Productos.css";


// =========================================
// COMPONENTE PRODUCTOS (INVENTARIO)
// =========================================

const Productos = () => {


  // =========================================
  // useState PARA FORMULARIO
  // =========================================

  const [nombreProducto, setNombreProducto] = useState("");
  const [detalleProducto, setDetalleProducto] = useState("");
  const [valorUnitario, setValorUnitario] = useState("");


  // =========================================
  // useState PARA INVENTARIO
  // =========================================

  const [inventario, setInventario] = useState([]);


  // =========================================
  // useState PARA MODO EDICIÓN
  // =========================================

  const [modoEdicion, setModoEdicion] = useState(false);
  const [idEditando, setIdEditando] = useState(null);


  // =========================================
  // FUNCIÓN GUARDAR / ACTUALIZAR PRODUCTO
  // =========================================

  const guardarProducto = () => {

    // Validamos campos vacíos
    if (
      nombreProducto === "" ||
      detalleProducto === "" ||
      valorUnitario === ""
    ) {
      alert("Por favor completa todos los campos");
      return;
    }


    // =========================================
    // SI ESTA EN MODO EDICIÓN
    // =========================================

    if (modoEdicion) {

      const productosActualizados = inventario.map((item) =>
        item.id === idEditando
          ? {
              ...item,
              nombre: nombreProducto,
              detalle: detalleProducto,
              valor: valorUnitario
            }
          : item
      );

      setInventario(productosActualizados);

      setModoEdicion(false);
      setIdEditando(null);

      alert("Producto modificado correctamente ✏️");

    } else {

      // =========================================
      // CREAR NUEVO PRODUCTO
      // =========================================

      const nuevoProducto = {
        id: Date.now(),
        nombre: nombreProducto,
        detalle: detalleProducto,
        valor: valorUnitario
      };

      setInventario([...inventario, nuevoProducto]);

      alert("Producto guardado correctamente ✅");
    }


    // =========================================
    // LIMPIAR FORMULARIO
    // =========================================

    setNombreProducto("");
    setDetalleProducto("");
    setValorUnitario("");
  };


  // =========================================
  // FUNCIÓN ELIMINAR PRODUCTO
  // =========================================

  const eliminarProducto = (id) => {

    const nuevoInventario = inventario.filter(
      (item) => item.id !== id
    );

    setInventario(nuevoInventario);

    alert("Producto eliminado 🗑️");
  };


  // =========================================
  // FUNCIÓN EDITAR PRODUCTO
  // =========================================

  const modificarProducto = (item) => {

    setModoEdicion(true);
    setIdEditando(item.id);

    setNombreProducto(item.nombre);
    setDetalleProducto(item.detalle);
    setValorUnitario(item.valor);
  };


  // =========================================
  // RETORNO DEL COMPONENTE
  // =========================================

  return (
    <div className="container">

      <div className="card">


        {/* =========================================
            LOGO
        ========================================= */}

        <div className="logo-container">
          <img
            src="/logo.png"
            alt="Logo"
            className="logo-image"
          />
        </div>


        {/* =========================================
            TÍTULO
        ========================================= */}

        <h2 className="titulo">
          INVENTARIO DE PRODUCTOS
        </h2>


        {/* =========================================
            FORMULARIO
        ========================================= */}

        <label>Nombre producto</label>
        <input
          type="text"
          className="input"
          value={nombreProducto}
          onChange={(e) => setNombreProducto(e.target.value)}
        />

        <label>Detalle producto</label>
        <input
          type="text"
          className="input"
          value={detalleProducto}
          onChange={(e) => setDetalleProducto(e.target.value)}
        />

        <label>Valor unitario</label>
        <input
          type="number"
          className="input"
          value={valorUnitario}
          onChange={(e) => setValorUnitario(e.target.value)}
        />


        {/* =========================================
            BOTÓN GUARDAR / ACTUALIZAR
        ========================================= */}

        <div className="buttons-container">

          <button className="btn-pedido" onClick={guardarProducto}>
            {modoEdicion ? "Actualizar" : "Guardar"}
          </button>

        </div>


        {/* =========================================
            LISTA DE INVENTARIO
        ========================================= */}

        <div className="inventario-lista">

          <h3>Productos agregados</h3>

          {inventario.length === 0 ? (
            <p>No hay productos en el inventario</p>
          ) : (
            inventario.map((item) => (
              <div key={item.id} className="item">


                {/* INFORMACIÓN PRODUCTO */}
                <p><strong>Nombre:</strong> {item.nombre}</p>
                <p><strong>Detalle:</strong> {item.detalle}</p>
                <p><strong>Valor:</strong> ${item.valor}</p>


                {/* =========================================
                    BOTONES POR PRODUCTO
                ========================================= */}

                <button
                  className="btn-pedido"
                  onClick={() => modificarProducto(item)}
                >
                  Editar
                </button>

                <button
                  className="btn-pedido"
                  onClick={() => eliminarProducto(item.id)}
                >
                  Eliminar
                </button>

              </div>
            ))
          )}

        </div>

      </div>
    </div>
  );
};


// =========================================
// EXPORTAMOS COMPONENTE
// =========================================

export default Productos;