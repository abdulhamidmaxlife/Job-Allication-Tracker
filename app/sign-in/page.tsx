export default function SignIn() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <main className="flex-1">
        <section className="container mx-auto px-4 py-32">
          <div className="mx-auto max-w-4xl text-center ">
            <h1 className="text-black mb-6 text-6xl font-bold">Sign In</h1>
            <p className="text-muted-foreground mb-10 text-xl">Access your account to manage your job applications.</p>
            {/* Sign-in form goes here */}
          </div>
        </section>
      </main>
    </div>
  );
}