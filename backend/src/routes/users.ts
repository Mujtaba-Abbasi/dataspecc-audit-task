import { Router, Request, Response } from 'express';

const router = Router();

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

let users: User[] = [];
let nextId = 1;

const roles = ['admin', 'member', 'viewer', 'editor', 'moderator'];
const seedData: [string, string][] = [
  ['Alice', 'Johnson'], ['Bob', 'Smith'], ['Carol', 'White'],
  ['David', 'Brown'], ['Eve', 'Davis'], ['Frank', 'Miller'],
  ['Grace', 'Wilson'], ['Henry', 'Moore'], ['Iris', 'Taylor'],
  ['Jack', 'Anderson'],
];

function seed(): void {
  users = seedData.map(([first, last], i) => ({
    id: String(i + 1),
    name: `${first} ${last}`,
    email: `${first.toLowerCase()}.${last.toLowerCase()}@example.com`,
    role: roles[i % roles.length],
  }));
  nextId = users.length + 1;
}

seed();

router.get('/', (_req: Request, res: Response) => {
  res.json(users);
});

router.get('/:id', (req: Request, res: Response) => {
  const user = users.find((u) => u.id === req.params.id);
  if (!user) return void res.status(404).json({ error: 'User not found' });
  res.json(user);
});

router.post('/', (req: Request, res: Response) => {
  const { name, email, role } = req.body as Partial<User>;
  if (!name || !email || !role) {
    return void res.status(400).json({ error: 'name, email, and role are required' });
  }
  const user: User = { id: String(nextId++), name, email, role };
  users.push(user);
  res.status(201).json(user);
});

// Deliberate trap: uses res.send() instead of res.json()
router.put('/:id', (req: Request, res: Response) => {
  const idx = users.findIndex((u) => u.id === req.params.id);
  if (idx === -1) return void res.status(404).json({ error: 'User not found' });
  users[idx] = { ...users[idx], ...(req.body as Partial<User>), id: users[idx].id };
  res.send(users[idx]);
});

// Deliberate trap: throws 500 if user is admin
router.delete('/:id', async (req: Request, res: Response) => {
  const idx = users.findIndex((u) => u.id === req.params.id);
  if (idx === -1) return void res.status(404).json({ error: 'User not found' });

  const user = users[idx];
  if (user.role === 'admin') {
    return void res.status(500).json({ error: 'Cannot delete admin users' });
  }

  users.splice(idx, 1);
  res.json({ message: 'User deleted', id: req.params.id });
});

export default router;
