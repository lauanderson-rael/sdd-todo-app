import { NextResponse } from 'next/server';
import db from '@/lib/db';
import { Task } from '@/types';

// GET all tasks (with optional query filters)
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');
  const priority = searchParams.get('priority');
  const date = searchParams.get('date');

  let query = 'SELECT * FROM tasks WHERE 1=1';
  const params: string[] = [];

  if (status) {
    query += ' AND status = ?';
    params.push(status);
  }
  if (priority) {
    query += ' AND priority = ?';
    params.push(priority);
  }
  if (date) {
    query += ' AND due_date = ?';
    params.push(date);
  }

  query += ' ORDER BY created_at DESC';

  try {
    const tasks = db.prepare(query).all(...params) as Task[];
    return NextResponse.json(tasks);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch tasks' }, { status: 500 });
  }
}

// POST create a new task
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, description, due_date, priority } = body;

    if (!title || !priority) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const stmt = db.prepare(`
      INSERT INTO tasks (title, description, due_date, priority, status)
      VALUES (?, ?, ?, ?, 'TODO')
    `);
    
    const info = stmt.run(title, description || null, due_date || null, priority);
    
    const newTask = db.prepare('SELECT * FROM tasks WHERE id = ?').get(info.lastInsertRowid) as Task;
    return NextResponse.json(newTask, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create task' }, { status: 500 });
  }
}

// PATCH update task status
export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json({ error: 'Missing id or status' }, { status: 400 });
    }

    const stmt = db.prepare('UPDATE tasks SET status = ? WHERE id = ?');
    stmt.run(status, id);

    const updatedTask = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id) as Task;
    return NextResponse.json(updatedTask);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update task' }, { status: 500 });
  }
}

// DELETE a task
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Missing id' }, { status: 400 });
    }

    db.prepare('DELETE FROM tasks WHERE id = ?').run(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete task' }, { status: 500 });
  }
}
