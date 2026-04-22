import { cn } from '../../lib/cn';

// DataTable: simple responsive table for admin pages
// columns: [{ key: 'name', label: 'Name', render?: (value, row) => JSX }]
// data: array of objects
export default function DataTable({ columns, data, className }) {
  return (
    <div className={cn('overflow-x-auto', className)}>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-ink/10">
            {columns.map((col) => (
              <th
                key={col.key}
                className="text-left text-xs font-medium text-ink-faint uppercase tracking-wider py-3 px-3 first:pl-0 last:pr-0"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={row.id || i} className="border-b border-ink/5 hover:bg-paper-2/50 transition-colors">
              {columns.map((col) => (
                <td key={col.key} className="py-3 px-3 first:pl-0 last:pr-0 text-ink">
                  {col.render ? col.render(row[col.key], row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {data.length === 0 && (
        <p className="text-center text-sm text-ink-faint py-8">No data found</p>
      )}
    </div>
  );
}
