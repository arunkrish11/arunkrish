const funnyLines = [
    "This guy fixes websites when they break for no reason.",
    "He likes to call himself Krish. Don’t ask why.",
    "No girlfriend. Just commits, bugs, and fixes.",
    "Easy to talk to, unless you break the production build.",
    "Turning coffee into websites… slowly.",
    "Loading… probably debugging something unnecessary.",
    "Yes, this is taking time. Just like real development.",
];

export default function Loading() {
    const randomLine =
        funnyLines[Math.floor(Math.random() * funnyLines.length)];
    return (
        <div className="h-screen flex flex-col items-center justify-center">
            <p className="font-bold text-3xl"> {randomLine} </p>
            <div className="flex  mt-10 space-x-2">
                <svg className="size-10 bg-black animate-spin"></svg>
            </div>
        </div>
    );
}
