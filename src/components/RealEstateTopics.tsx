const TOPICS = [
  {
    title: 'Buying a home',
    intro: 'Prepare before you start viewing properties.',
    points: [
      'Set a total budget that includes deposit, fees, taxes, insurance, and ongoing maintenance.',
      'Compare homes using the same criteria, such as location, condition, commute, and future needs.',
      'Review ownership documents and arrange an independent inspection before committing.',
    ],
  },
  {
    title: 'Selling a property',
    intro: 'Make the home easy to assess and compare.',
    points: [
      'Compare recent sales of similar homes in the same area before setting an asking price.',
      'Prepare clear photos, accurate room measurements, and a concise list of improvements.',
      'Review each offer alongside its conditions, timing, and evidence of financing.',
    ],
  },
  {
    title: 'Understanding financing',
    intro: 'Look beyond the advertised monthly payment.',
    points: [
      'Compare the full cost of borrowing, including interest, fees, insurance, and any required charges.',
      'Check how the payment changes if the rate or loan term changes.',
      'Keep a reserve for repairs and other ownership costs after making the deposit.',
    ],
  },
  {
    title: 'Renting with confidence',
    intro: 'Know the terms before signing a lease.',
    points: [
      'Confirm the rent, deposit, payment dates, renewal terms, and notice period in writing.',
      'Record the property condition at move-in and understand who handles repairs.',
      'Include utilities, transport, and other regular costs when comparing places.',
    ],
  },
  {
    title: 'Property investment',
    intro: 'Assess both income potential and downside risk.',
    points: [
      'Estimate income after vacancy, maintenance, management, taxes, and financing costs.',
      'Check local demand, access, infrastructure, and the property’s condition.',
      'Allow for changes in rent, interest rates, and resale timing before investing.',
    ],
  },
  {
    title: 'Reading market trends',
    intro: 'Use local evidence and check when it was collected.',
    points: [
      'Track available listings, recent completed sales, and how long homes take to sell.',
      'Compare similar properties in the same area rather than relying on broad averages.',
      'Treat online estimates as a starting point and verify important figures with current local sources.',
    ],
  },
];

export function RealEstateTopics() {
  return (
    <section
      aria-labelledby="real-estate-topics-title"
      className="border-t border-[#E8E6E1] bg-[#F6F4EE] px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 max-w-2xl">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#69765f]">
            Guides &amp; insights
          </p>
          <h2
            id="real-estate-topics-title"
            className="font-serif text-3xl font-medium tracking-tight text-[#27362d] sm:text-4xl"
          >
            Make your next move with more confidence
          </h2>
          <p className="mt-3 text-sm leading-6 text-[#77766e]">
            Explore practical starting points for buying, selling, renting, and understanding property.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TOPICS.map((topic) => (
            <details
              key={topic.title}
              className="group border border-[#E1DED5] bg-white p-5 transition-colors open:border-[#8A9A5B]"
            >
              <summary className="cursor-pointer list-none font-serif text-xl font-medium text-[#27362d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#71806A]">
                <span className="flex items-center justify-between gap-4">
                  {topic.title}
                  <span
                    aria-hidden="true"
                    className="text-lg text-[#71806A] transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </span>
                <span className="mt-2 block font-sans text-sm leading-6 text-[#77766e]">
                  {topic.intro}
                </span>
              </summary>
              <ul className="mt-4 space-y-2 border-t border-[#E8E6E1] pt-4 text-sm leading-6 text-[#5f6258]">
                {topic.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8A9A5B]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
