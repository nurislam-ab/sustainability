import express from "express";
const router = express.Router();

/**
 * @swagger
 * /materials:
 *   get:
 *     summary: Retrieve a list of materials
 *     responses:
 *       200:
 *         description: A list of materials
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     example: 1
 *                   name:
 *                     type: string
 *                     example: Material 1
 */
router.get("/materials", (req, res) => {
  // Logic to get materials
});

/**
 * @swagger
 * /materials/{id}:
 *   get:
 *     summary: Retrieve a single material by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The material ID
 *     responses:
 *       200:
 *         description: A single material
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
 *                   example: Material 1
 */
router.get("/materials/:id", (req, res) => {
  // Logic to get a material by ID
});

/**
 * @swagger
 * /materials:
 *   post:
 *     summary: Create a new material
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Material 1
 *               category_id:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: Material created successfully
 */
router.post("/materials", (req, res) => {
  // Logic to create a new material
});

/**
 * @swagger
 * /materials/{id}:
 *   put:
 *     summary: Update a material by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The material ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Material 1
 *               category_id:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       200:
 *         description: Material updated successfully
 */
router.put("/materials/:id", (req, res) => {
  // Logic to update a material by ID
});

/**
 * @swagger
 * /materials/{id}:
 *   delete:
 *     summary: Delete a material by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The material ID
 *     responses:
 *       204:
 *         description: Material deleted successfully
 */
router.delete("/materials/:id", (req, res) => {
  // Logic to delete a material by ID
});

export default router;
