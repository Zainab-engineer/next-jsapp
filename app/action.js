// app/actions.js
'use server'

import { sql } from '@/lib/db';
import { revalidatePath } from 'next/cache';

export async function saveTaskToDb(taskText, est) {
  try {
    await sql`
      INSERT INTO tasks (text, est) 
      VALUES (${taskText}, ${est})
    `;
    revalidatePath('/'); // Refresh the page data
  } catch (error) {
    console.error("Database Error:", error);
    throw new Error("Failed to save task.");
  }
}