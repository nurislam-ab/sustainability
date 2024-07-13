import express from "express";
import {
  getSimulationById,
  getSimulations,
  createSimulation,
  updateSimulation,
  deleteSimulation,
} from "../controllers/simulation_controller.js";

const router = express.Router();

/**
 * @swagger
 * /simulation:
 *   get:
 *     summary: Retrieve simulation data
 *     responses:
 *       200:
 *         description: Simulation data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   example: 1
 *                 name:
 *                   type: string
 *                   example: Simulation 1
 */
router.get("/simulations", getSimulations);

/**
 * @swagger
 * /simulation/{id}:
 *   get:
 *     summary: Retrieve a single simulation by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The simulation ID
 *     responses:
 *       200:
 *         description: A single simulation
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   example: 1
 *                 name:
 *                   type: string
 *                   example: Simulation 1
 */
router.get("/simulations/:id", getSimulationById);

/**
 * @swagger
 * /simulation:
 *   post:
 *     summary: Create a new simulation
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               product_id:
 *                 type: integer
 *                 example: 1
 *               component_id:
 *                 type: integer
 *                 example: 1
 *               material_id:
 *                 type: integer
 *                 example: 1
 *               emission_level:
 *                 type: number
 *                 example: 100.5
 *               weight:
 *                 type: number
 *                 example: 50
 *               quantity:
 *                 type: integer
 *                 example: 10
 *               componentOriginalData:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     name:
 *                       type: string
 *                       example: 'Motor'
 *                     y:
 *                       type: number
 *                       example: 513.6
 *               componentAdjustedData:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     name:
 *                       type: string
 *                       example: 'Motor'
 *                     y:
 *                       type: number
 *                       example: 5141.14
 *               materialOriginalData:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     name:
 *                       type: string
 *                       example: 'ST17'
 *                     y:
 *                       type: number
 *                       example: 2374.255
 *               materialAdjustedData:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     name:
 *                       type: string
 *                       example: 'PLL10'
 *                     y:
 *                       type: number
 *                       example: 513.6
 *     responses:
 *       201:
 *         description: Simulation created successfully
 */
router.post("/simulation", createSimulation);

/**
 * @swagger
 * /simulation/{id}:
 *   put:
 *     summary: Update a simulation by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The simulation ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               product_id:
 *                 type: integer
 *                 example: 1
 *               component_id:
 *                 type: integer
 *                 example: 1
 *               material_id:
 *                 type: integer
 *                 example: 1
 *               emission_level:
 *                 type: number
 *                 example: 100.5
 *               weight:
 *                 type: number
 *                 example: 50
 *               quantity:
 *                 type: integer
 *                 example: 10
 *               componentOriginalData:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     name:
 *                       type: string
 *                       example: 'Motor'
 *                     y:
 *                       type: number
 *                       example: 513.6
 *               componentAdjustedData:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     name:
 *                       type: string
 *                       example: 'Motor'
 *                     y:
 *                       type: number
 *                       example: 5141.14
 *               materialOriginalData:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     name:
 *                       type: string
 *                       example: 'ST17'
 *                     y:
 *                       type: number
 *                       example: 2374.255
 *               materialAdjustedData:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     name:
 *                       type: string
 *                       example: 'PLL10'
 *                     y:
 *                       type: number
 *                       example: 513.6
 *     responses:
 *       200:
 *         description: Simulation updated successfully
 */
router.put("/simulation/:id", updateSimulation);

/**
 * @swagger
 * /simulation/{id}:
 *   delete:
 *     summary: Delete a simulation by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The simulation ID
 *     responses:
 *       204:
 *         description: Simulation deleted successfully
 */
router.delete("/simulation/:id", deleteSimulation);

export default router;
