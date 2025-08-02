"use server";
import { revalidatePath } from "next/cache";
import { FormData } from "../../types/types";

export async function submitResult(data: FormData) {
  try {
    const response = await fetch('http://localhost:3000/api/rating', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data), 
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`API Error: ${response.status} - ${errorText}`);
    }
    revalidatePath("/congrats");
    return { success: true, data: await response.json() };

  } catch (error) {
    return { success: false, error: (error as Error).message };
  }
}