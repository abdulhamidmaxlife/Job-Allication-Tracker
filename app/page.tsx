import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <main className="flex-1">
        <section className="container mx-auto px-4 py-32">
          <div className="mx-auto max-w-4xl text-center ">
            <h1 className="text-black mb-6 text-6xl font-bold">A better way to track your job</h1>
            <p className="text-muted-foreground mb-10 text-xl">Capture, organize, and manage your job applications effortlessly.</p>
            <div className="flex flex-col items-center gap-4">
              <button className="bg-primary text-white px-4 py-2 rounded">Start for free</button>
              <p className="text-muted-foreground mt-2">Free forever. No credit card required.</p>
          </div>
          </div>
          
        </section>
      </main>
    </div>
  );
}
