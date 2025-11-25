import { Button } from "./ui/button";

export function Comp() {
    return (<div className="flex flex-col gap-5">
        <div className="text-2xl text-red-400">Comp</div>
        <p>changes</p>
        <Button>
            click me
        </Button>
    </div>);
};
