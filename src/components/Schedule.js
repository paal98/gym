export default function Schedule(){
  const days = [
    { day: 'Mon', items: ['Morning', '05:00 - 09:00 ', 'Evening', '5:00 - 10:00'] },
      {
          day: 'Tue', items: ['Morning', '05:00 - 09:00 ', 'Evening', '5:00 - 10:00'] },
      { day: 'Wed', items: ['Morning', '05:00 - 09:00 ', 'Evening', '5:00 - 10:00'] },
      { day: 'Thu', items: ['Morning', '05:00 - 09:00 ', 'Evening', '5:00 - 10:00'] },
      { day: 'Fri', items: ['Morning', '05:00 - 09:00 ', 'Evening', '5:00 - 10:00'] },
      { day: 'Sat', items: ['Morning', '05:00 - 09:00 ', 'Evening', '5:00 - 10:00'] },
    { day: 'Sun', items: ['Closed / Maintenance'] },
  ]

  return (
    <section id="schedule" className="container-default py-16 md:py-24">
      <h2 className="text-3xl md:text-4xl font-bold">Weekly Schedule</h2>
      <div className="mt-8 grid sm:grid-cols-2 md:grid-cols-4 gap-4">
        {days.map(d => (
          <div key={d.day} className="card p-4">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold">{d.day}</h4>
            </div>
            <ul className="mt-3 text-slate-300 space-y-2">
              {d.items.map((it, idx) => <li key={idx}>• {it}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
