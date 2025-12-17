import React from "react";

async function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default async function Page() {
  await wait(3000);

  return (
    <div className="h-screen flex items-center justify-center">
      <h1 className="text-2xl font-bold">Welcome to my website!</h1>
    </div>
  );
}
