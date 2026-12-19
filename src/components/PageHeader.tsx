export function PageHeader({ date }: { date: string }) {
  const formattedDate = new Date(date).toLocaleDateString('ru-RU', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  });

  return (
    <header>
      <div className="wrap bar">
        <strong><img src="/favicon.svg" alt="" />Workout Tracker</strong>
        <span>Демо-дата · <time dateTime={date}>{formattedDate}</time></span>
      </div>
    </header>
  );
}
