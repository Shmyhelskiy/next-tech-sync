import UserForm from "@/components/congrats/UserForm";
import UserTable from "@/components/congrats/UserTable";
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
  
  return (
    <section 
      className="w-full flex justify-center items-center flex-col gap-8 px-44"
    >
      <UserTable data={tableData}/>
      <UserForm />
    </section>
  )
}