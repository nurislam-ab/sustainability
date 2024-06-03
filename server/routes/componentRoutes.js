import express from "express";
const router = express.Router();

/**
 * @swagger
 * /components:
 *   get:
 *     summary: Retrieve a list of components
 *     responses:
 *       200:
 *         description: A list of components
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
 *                     example: Component 1
 */
router.get("api/components", (req, res) => {
  // Logic to get components
});

/**
 * @swagger
 * /components/{id}:
 *   get:
 *     summary: Retrieve a single component by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The component ID
 *     responses:
 *       200:
 *         description: A single component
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
 *                   example: Component 1
 */
router.get("/components/:id", (req, res) => {
  // Logic to get a component by ID
});

/**
 * @swagger
 * /components:
 *   post:
 *     summary: Create a new component
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Component 1
 *               product_id:
 *                 type: integer
 *                 example: 1
 *               parent_id:
 *                 type: integer
 *                 example: 1
 *               weight:
 *                 type: number
 *                 example: 1.5
 *               quantity:
 *                 type: integer
 *                 example: 100
 *     responses:
 *       201:
 *         description: Component created successfully
 */
router.post("/components", (req, res) => {
  // Logic to create a new component
});

/**
 * @swagger
 * /components/{id}:
 *   put:
 *     summary: Update a component by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The component ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Component 1
 *               product_id:
 *                 type: integer
 *                 example: 1
 *               parent_id:
 *                 type: integer
 *                 example: 1
 *               weight:
 *                 type: number
 *                 example: 1.5
 *               quantity:
 *                 type: integer
 *                 example: 100
 *     responses:
 *       200:
 *         description: Component updated successfully
 */
router.put("/components/:id", (req, res) => {
  // Logic to update a component by ID
});

/**
 * @swagger
 * /components/{id}:
 *   delete:
 *     summary: Delete a component by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The component ID
 *     responses:
 *       204:
 *         description: Component deleted successfully
 */
router.delete("/components/:id", (req, res) => {
  // Logic to delete a component by ID
});

export default router;
