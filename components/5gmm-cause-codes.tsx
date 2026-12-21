import data from "@/lib/5gmm-cause-codes.json"

// Every 5GMM cause from TS 24.501 clause 9.11.3.2, collapsed by default
export function FiveGmmCauseCodes() {
  return (
    <details className="not-prose group mt-8">
      <summary className="cursor-pointer py-3 text-sm text-muted-foreground select-none hover:text-foreground">
        <span className="group-open:hidden">Show</span>
        <span className="hidden group-open:inline">Hide</span> Causes
      </summary>
      <ul className="text-sm">
        {data.causes.map(({ value, hex, name, explanation }) => (
          <li key={value} className="grid grid-cols-[3rem_1fr] gap-x-4 border-t py-2">
            <div className="font-mono">
              <p className="font-bold">#{value}</p>
              <p className="mt-1 text-muted-foreground">{hex}</p>
            </div>
            <div>
              <p className="font-medium">{name}</p>
              <p className="mt-1 text-muted-foreground">{explanation}</p>
            </div>
          </li>
        ))}
      </ul>
    </details>
  )
}
