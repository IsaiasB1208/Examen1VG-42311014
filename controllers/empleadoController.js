const Empleado = require("../models/empleado");

exports.getEmpleados = async (req, res) => {
  try {
    const empleados = await Empleado.findAll();
    res.json(empleados);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getEmpleadoById = async (req, res) => {
  try {
    const empleado = await Empleado.findByPk(req.params.id);
    if (!empleado) {
      return res.status(404).json({ message: "Empleado no encontrado" });
    }
    res.json(empleado);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createEmpleado = async (req, res) => {
  try {
    const { nombre, puesto, salario } = req.body;

    if (salario <= 0) {
      return res.status(400).json({ message: "El salario debe ser mayor que 0" });
    }

    const nuevoEmpleado = await Empleado.create({
      nombre,
      puesto,
      salario,
    });

    res.status(201).json(nuevoEmpleado);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateEmpleado = async (req, res) => {
  try {
    const empleado = await Empleado.findByPk(req.params.id);
    if (!empleado) {
      return res.status(404).json({ message: "Empleado no encontrado" });
    }

    const { nombre, puesto, salario, activo } = req.body;

    if (salario !== undefined && salario <= 0) {
      return res.status(400).json({ message: "El salario debe ser mayor que 0" });
    }

    await empleado.update({ nombre, puesto, salario, activo });

    res.json(empleado);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteEmpleado = async (req, res) => {
  try {
    const empleado = await Empleado.findByPk(req.params.id);
    if (!empleado) {
      return res.status(404).json({ message: "Empleado no encontrado" });
    }

    await empleado.update({ activo: false });

    res.json({ message: "Empleado desactivado correctamente" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
