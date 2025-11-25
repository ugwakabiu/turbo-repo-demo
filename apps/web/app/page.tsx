import { Comp } from "@repo/ui/components/comp"
import { Button } from "@repo/ui/components/ui/button"

export default function Page() {
  return (
    <main className="flex flex-col items-center justify-between min-h-screen p-24">
      <p className="fixed top-0 left-0 flex justify-center w-full px-4 pt-8 pb-6 border backdrop-blur-2xl border-neutral-800 from-inherit lg:static lg:w-auto lg:rounded-xl lg:p-4">
        examples/with-tailwind -&nbsp;
        <code className="font-mono font-bold">web</code>
      </p>
      <Button>
        from heheh
      </Button>
      <Comp />
    </main>
  );
}
