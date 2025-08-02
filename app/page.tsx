import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return <section 
    className="w-full flex justify-center"
  >
    <Button asChild size="lg">
      <Link href={'/congrats'}>
        Make congrants
      </Link>
    </Button>
  </section>;
}
