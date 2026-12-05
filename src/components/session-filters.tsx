export function SessionFilters({ action, q, band }: { action: string; q: string; band: string }) {
  return (
    <form className="filters" action={action} method="get">
      <label>
        Search
        <input name="q" defaultValue={q} placeholder="Activity, note, or person" />
      </label>
      <label>
        Band
        <select name="band" defaultValue={band}>
          <option value="">Any score</option>
          <option value="hard">9–10 high</option>
          <option value="middle">6–8 middle</option>
          <option value="moderate">1–5 moderate</option>
        </select>
      </label>
      <button className="btn btn-lime" type="submit">
        Filter
      </button>
    </form>
  );
}
