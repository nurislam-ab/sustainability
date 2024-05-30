import express from "express";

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
router.get("/simulation", (req, res) => {
  // Logic to get simulation data
});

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
router.get("/simulation/:id", (req, res) => {
  // Logic to get a simulation by ID
});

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
 *               name:
 *                 type: string
 *                 example: Simulation 1
 *               category_id:
 *                 type: integer
 *                 example: 1
 *               duration:
 *                 type: number
 *                 example: 60
 *               participants:
 *                 type: integer
 *                 example: 10
 *     responses:
 *       201:
 *         description: Simulation created successfully
 */
router.post("/simulation", (req, res) => {
  // Logic to create a new simulation
});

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
 *               name:
 *                 type: string
 *                 example: Simulation 1
 *               category_id:
 *                 type: integer
 *                 example: 1
 *               duration:
 *                 type: number
 *                 example: 60
 *               participants:
 *                 type: integer
 *                 example: 10
 *     responses:
 *       200:
 *         description: Simulation updated successfully
 */
router.put("/simulation/:id", (req, res) => {
  // Logic to update a simulation by ID
});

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
router.delete("/simulation/:id", (req, res) => {
  // Logic to delete a simulation by ID
});

export default router;