import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-24 text-center">
      <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
      <h2 className="text-3xl font-semibold text-foreground mb-4">
        Pagina niet gevonden
      </h2>
      <p className="text-lg text-muted-foreground mb-8">
        De pagina die je zoekt bestaat niet of is verplaatst.
      </p>
      <Button asChild size="lg">
        <Link href="/">Terug naar Home</Link>
      </Button>
    </div>
  );
}
