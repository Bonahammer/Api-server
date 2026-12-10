const express = require('express');
const router = express.Router();

let users = [
  { id: 1, name: 'Ada Lovelace', email: 'ada@example.com', phone: '123-456-7890' },
];

/**
 * @openapi
 * /api/users:
 *   get:
 *     summary: Get all users
 *     tags:
 *       - Users
 *     responses:
 *       200:
 *         description: List of users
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
 *                     example: Ada Lovelace
 *                   email:
 *                     type: string
 *                     example: ada@example.com
 *                   phone:
 *                     type: string
 *                     example: 123-456-7890
 */
router.get('/', (req, res) => {
  res.json(users);
});
/**
 * @openapi
 * /api/users/{id}:
 *   get:
 *     summary: Get a user by ID
 *     tags:
 *       - Users
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *         description: Numeric ID of the user to retrieve
 *     responses:
 *       200:
 *         description: User details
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
 *                   example: Ada Lovelace
 *                 email:
 *                   type: string
 *                   example: ada@example.com
 *                 phone:
 *                   type: string
 *                   example: 123-456-7890
 *       404:
 *         description: user not found
 */
router.get('/:id', (req, res) => {
  const userId = Number(req.params.id);
  const user = users.find((u) => u.id === userId);

  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  return res.json(user);
});
/**
 * @openapi
 * /api/users:
 *   post:
 *     summary: Create a user
 *     tags:
 *       - Users
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - phone
 *             properties:
 *               name:
 *                 type: string
 *                 example: Grace Hopper
 *               email:
 *                 type: string
 *                 example: grace@example.com
 *               phone:
 *                 type: string
 *                 example: 123-456-7890
 *     responses:
 *       201:
 *         description: User created successfully
 *       400:
 *         description: Missing required fields
 * 
 * 
 */
router.post('/', (req, res) => {
  const { name, email, phone } = req.body;

  if (!name || !email || !phone) {
    return res.status(400).json({ error: 'name, email, and phone are required' });
  }

  const newUser = {
    id: users.length + 1,
    name,
    email,
    phone
  };

  users.push(newUser);
  return res.status(201).json(newUser);
});

module.exports = router;
/**
 * @openapi
 * /api/users/{id}:
 *   delete:
 *     summary: Delete a user by ID
 *     tags:
 *       - Users
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *         description: Numeric ID of the user to delete
 *     responses:
 *       200:
 *         description: User deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: User deleted
 *       404:
 *         description: User not found
 */
router.delete('/:id', (req, res) => {
  const userId = Number(req.params.id);
  const index = users.findIndex((user) => user.id === userId);

  if (index === -1) {
    return res.status(404).json({ error: 'User not found' });
  }

  users.splice(index, 1);
  return res.json({ message: 'User deleted' });
});
/**
 * @openapi
 * /api/users/{id}:
 *   put:
 *     summary: Update a user by ID
 *     tags:
 *       - Users
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *         description: Numeric ID of the user to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - phone
 *             properties:
 *               name:
 *                 type: string
 *                 example: Ada Byron
 *               email:
 *                 type: string
 *                 example: ada.byron@example.com
 *               phone:
 *                 type: string
 *                 example: 987-654-3210
 *     responses:
 *       200:
 *         description: User updated successfully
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
 *                   example: Ada Byron
 *                 email:
 *                   type: string
 *                   example: ada.byron@example.com
 *                 phone:
 *                   type: string
 *                   example: 987-654-3210
 *       400:
 *         description: Missing required fields
 *       404:
 *         description: User not found
 */
router.put('/:id', (req, res) => {
  const userId = Number(req.params.id);
  const user = users.find((u) => u.id === userId);

  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  const { name, email, phone } = req.body;
  if (!name || !email || !phone) {
    return res.status(400).json({ error: 'name, email, and phone are required' });
  }

  user.name = name;
  user.email = email;
  user.phone = phone;
  return res.json(user);
});