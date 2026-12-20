import type { DecisionTableData } from '@/data/decisionTables';

export const DecisionTable = ({ heading, intro, columns, rows }: DecisionTableData) => (
  <section className="py-16 bg-white px-4">
    <div className="max-w-5xl mx-auto">
      <h2 className="font-heading text-2xl md:text-3xl text-navy mb-3 text-center">
        {heading}
      </h2>
      <p className="font-body text-text-secondary text-center max-w-3xl mx-auto mb-8 leading-relaxed">
        {intro}
      </p>
      <div className="overflow-x-auto rounded-lg border border-border shadow-premium">
        <table className="w-full min-w-[36rem] text-left">
          <thead className="bg-navy text-white">
            <tr>
              {columns.map((column) => (
                <th key={column} scope="col" className="font-body text-sm font-semibold px-4 py-3">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[0]} className="border-t border-border bg-white even:bg-bg-light">
                {row.map((cell, index) => (
                  <td
                    key={`${row[0]}-${index}`}
                    className={`font-body text-sm px-4 py-3 align-top ${index === 0 ? 'font-semibold text-navy' : 'text-text-secondary'}`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </section>
);
