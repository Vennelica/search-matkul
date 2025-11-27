document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("searchForm");
  const input = document.getElementById("searchInput");
  const resultArea = document.getElementById("resultArea");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const keyword = input.value.trim();

    if (keyword === "") {
      alert("Masukkan nama mata kuliah!");
      return;
    }

    const response = await fetch("api/get_jadwal.php?q=" + keyword);
    const data = await response.json();

    if (data.length === 0) {
      resultArea.innerHTML = `
        <div class="alert alert-warning">
          Tidak ada jadwal ditemukan untuk "<strong>${keyword}</strong>"
        </div>
      `;
      return;
    }

    let html = `
      <div class="card shadow-sm result-card">
        <div class="card-body">
          <h5 class="fw-bold mb-3">Hasil Pencarian: ${keyword}</h5>
          <div class="table-responsive">
            <table class="table table-bordered table-striped">
              <thead class="custom-header">
                <tr>
                  <th>Kelas</th>
                  <th>Hari</th>
                  <th>Mata Kuliah</th>
                  <th>Jam</th>
                  <th>Kode Ruangan</th>
                  <th>SKS</th>
                  <th>Jumlah</th>
                </tr>
              </thead>
              <tbody>
    `;

    data.forEach((item) => {
      html += `
        <tr>
          <td>${item.kelas}</td>
          <td>${item.hari}</td>
          <td>${item.nama_matkul}</td>
          <td>${item.periode_jam}</td>
          <td>${item.kode_ruangan}</td>
          <td>${item.sks}</td>
          <td>${item.jumlah_murid}</td>
        </tr>
      `;
    });

    html += `
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    resultArea.innerHTML = html;
  });
});
