type Props = {
  params: Promise<{ id: string }>;
};

export default async function EventDetailPage({ params }: Props) {
  const { id } = await params;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">Event Detail</h1>
      <p className="text-muted-foreground">Viewing event: {id}</p>
    </main>
  );
}
