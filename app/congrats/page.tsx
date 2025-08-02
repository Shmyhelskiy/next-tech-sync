import { Participant } from "@/types/types";

async function getData(): Promise<Participant[]> {
  try {
    const res = await fetch('http://localhost:3000/api/rating')
    const data: Participant[] = await res.json();
    return data;
  } catch (err) {

    console.log(err);
    return [];
  }
}

export default async function Page() {

  const tableData = await getData();
  console.log(tableData);
  
  return (
    <section>

    </section>
  )
}