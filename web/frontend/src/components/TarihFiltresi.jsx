
function TarihFiltresi({
  baslangicTarihi,
  setBaslangicTarihi,
  bitisTarihi,
  setBitisTarihi
}) {
  return (
    <div>
      <label>
        Başlangıç Tarihi:
        <input
          type="date"
          value={baslangicTarihi}
          onChange={(event) =>
            setBaslangicTarihi(event.target.value)
          }
        />
      </label>

      <label>
        Bitiş Tarihi:
        <input
          type="date"
          value={bitisTarihi}
          onChange={(event) =>
            setBitisTarihi(event.target.value)
          }
        />
      </label>
    </div>
  );
}

export default TarihFiltresi;
