
function HisseSecimi({
  hisseler,
  seciliHisse,
  setSeciliHisse
}) {
  return (
    <select
      value={seciliHisse}
      onChange={(event) => setSeciliHisse(event.target.value)}
    >
      <option value="">Bir hisse seçiniz</option>

      {hisseler.map((hisse) => (
        <option key={hisse.symbol} value={hisse.symbol}>
          {hisse.symbol} - {hisse.name}
        </option>
      ))}
    </select>
  );
}

export default HisseSecimi;
