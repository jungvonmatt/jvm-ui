export default async function DestinationPage({ params }) {
  const { path } = await params;

  return (
    <main className="p-4">
      <h1 className="text-headline">{path.join("/")}</h1>
    </main>
  );
}
