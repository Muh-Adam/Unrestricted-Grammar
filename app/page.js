import Nav from "../components/Nav";
import WatchButton from "../components/WatchButton";
import Hierarchy from "../components/Hierarchy";
import LiveRule from "../components/LiveRule";
import { DerivationProvider, DerivationPlayer, RuleList } from "../components/Derivation";

const Tape = () => (
  <>
    <i /><i /><i /><i /><i /><i /><i /><i />
  </>
);

export default function Page() {
  return (
    <DerivationProvider>
      <Nav />
      <header className="hero">
        <div className="wrap">
          <div>
            <h1 className="in">Unrestricted Grammar<span>Tata bahasa Tipe 0</span></h1>
            <p className="in">Jenis tata bahasa paling umum dalam Hierarki Chomsky. Bentuk aturan produksinya tidak dibatasi seperti pada tata bahasa reguler, bebas konteks, atau peka konteks.</p>
            <p className="in cta"><WatchButton /><a className="btn ghost" href="#apa">Mulai belajar</a><a className="btn ghost" href="#contoh">Lihat contoh</a></p>
          </div>
          <DerivationPlayer />
        </div>
      </header>

      <main>
        <section id="video" className="alt">
          <div className="wrap">
            <h2>Tonton videonya</h2>
            <p>Video animasi bersama maskot Tata yang menjelaskan Unrestricted Grammar dengan narasi suara. Durasinya sekitar 9 menit 44 detik.</p>
            <div className="vframe">
              <video id="tata-video" controls preload="metadata" playsInline poster="/video/tata-poster.jpg">
                <source src="/video/tata-grammar.mp4" type="video/mp4" />
                Browser Anda tidak mendukung pemutaran video.
              </video>
            </div>
          </div>
        </section>

        <section id="apa">
          <div className="wrap def">
            <div>
              <h2>Apa itu Unrestricted Grammar?</h2>
              <p>Unrestricted Grammar atau tata bahasa tak terbatas disebut “tak terbatas” karena bentuk aturan produksinya tidak dibatasi secara ketat. Bentuk umum produksinya adalah <span className="m">α → β</span>, dengan syarat <span className="m">α</span> mengandung setidaknya satu nonterminal.</p>
              <p>Sisi kanan <span className="m">β</span> boleh berupa urutan terminal dan/atau nonterminal, termasuk string kosong <span className="m">ε</span>.</p>
              <p><strong>Contoh aturan yang diperbolehkan:</strong></p>
              <div className="ex"><span>AB → a</span><span>aB → bA</span><span>S → ε</span></div>
              <p className="note">Produksi <span className="m">AB → a</span> dapat mengurangi panjang string. Ini diperbolehkan di Unrestricted Grammar, tetapi umumnya tidak di Context-Sensitive Grammar.</p>
            </div>
            <div className="formal">
              <div className="g">G = (V, Σ, P, S)</div>
              <dl>
                <dt>V</dt><dd>{"himpunan variabel atau nonterminal, misalnya {S, A, B}"}</dd>
                <dt>Σ</dt><dd>{"himpunan terminal, misalnya {a, b, c}"}</dd>
                <dt>P</dt><dd>himpunan aturan produksi</dd>
                <dt>S</dt><dd>simbol awal, dengan S ∈ V</dd>
              </dl>
            </div>
          </div>
        </section>

        <section id="beda" className="alt">
          <div className="wrap">
            <h2>Perbedaan dengan tiga jenis grammar lainnya</h2>
            <p>Perbedaan utamanya ada pada bentuk sisi kiri aturan produksi dan batasan yang diberikan pada aturan. Pilih tipe untuk melihat detailnya.</p>
            <Hierarchy />
            <p className="incl">Regular ⊂ Context-Free ⊂ Context-Sensitive ⊂ Recursively Enumerable</p>
            <p className="note" style={{ marginInline: "auto" }}>Setiap bahasa yang dapat dihasilkan grammar Tipe 3, 2, atau 1 juga dapat dihasilkan grammar Tipe 0. Namun tidak semua bahasa Tipe 0 termasuk dalam tiga kelas sebelumnya.</p>
          </div>
        </section>

        <section id="kerja">
          <div className="wrap">
            <h2>Bagaimana aturan produksinya bekerja?</h2>
            <p>Produksi diterapkan dengan mencari sisi kiri aturan sebagai bagian yang berurutan di dalam string, lalu menggantinya dengan sisi kanan.</p>
            <div className="steps">
              <div className="step"><h3>Aturan</h3><p>Ada aturan produksi:</p><div className="eq">α → β</div></div>
              <div className="step"><h3>String saat ini</h3><p>Sisi kiri ditemukan di dalam string:</p><div className="eq">u<span className="hl">α</span>v</div></div>
              <div className="step"><h3>Satu langkah derivasi</h3><p>Bagian itu diganti sisi kanan:</p><div className="eq">u<span className="hl">β</span>v</div></div>
            </div>
            <LiveRule />
            <p style={{ marginTop: "1rem" }}>Aturan dapat mengubah beberapa simbol sekaligus, termasuk menghapus simbol atau mengubah terminal, selama sisi kiri tetap memuat setidaknya satu nonterminal.</p>
          </div>
        </section>

        <section id="contoh" className="alt">
          <div className="wrap">
            <h2>Contoh grammar: aⁿbⁿcⁿ</h2>
            <p>Bahasa <span className="m">{"L = { aⁿbⁿcⁿ | n ≥ 1 }"}</span> berisi string seperti <span className="code">abc</span>, <span className="code">aabbcc</span>, dan <span className="code">aaabbbccc</span>. Putar derivasi di bagian atas halaman: aturan yang sedang dipakai akan menyala di daftar ini.</p>
            <div className="ruleset">
              <h3>Aturan produksi</h3>
              <RuleList />
            </div>
            <p style={{ marginTop: "1.2rem" }}>Aturan <span className="m">CB → BC</span> membantu mengatur ulang simbol sebelum <span className="m">B</span> dan <span className="m">C</span> diubah menjadi terminal. Contoh ini menunjukkan bahwa aturan dapat bekerja pada konteks yang lebih kompleks daripada grammar bebas konteks.</p>
          </div>
        </section>

        <section id="mesin">
          <div className="wrap">
            <h2>Mesin untuk mengenali bahasa Tipe 0</h2>
            <p>Mesin yang setara dengan Unrestricted Grammar adalah Turing Machine. Mesin menerima string masukan <span className="m">w</span> jika menemukan derivasi <span className="m">S ⇒* w</span>: setelah sejumlah langkah produksi, grammar menghasilkan tepat <span className="m">w</span>.</p>
            <p>Turing Machine dapat melakukannya karena mampu membaca dan menulis pada pita, mengubah isi pita, menggerakkan kepala ke kiri atau kanan, dan menyimpan informasi kerja.</p>
            <div className="mach">
              <div className="mc accept">
                <h3>Mengenali</h3>
                <div className="mt"><span className="head" aria-hidden="true">▼</span><Tape /></div>
                <p>Jika string termasuk bahasa, mesin akan menerima.</p>
                <p className="verdict">w ∈ L</p>
              </div>
              <div className="mc loop">
                <h3>Memutuskan</h3>
                <div className="mt"><span className="head" aria-hidden="true">▼</span><Tape /></div>
                <p>Mesin selalu berhenti dan menjawab “diterima” atau “ditolak”. Tidak setiap bahasa Tipe 0 dapat diputuskan.</p>
                <p className="verdict">w ∉ L</p>
              </div>
            </div>
            <p className="note">Untuk string yang bukan anggota bahasa, mesin pengenal Tipe 0 dapat berjalan terus tanpa berhenti.</p>
          </div>
        </section>

        <section id="ringkas" className="sum">
          <div className="wrap">
            <h2>Ringkasan</h2>
            <ul>
              <li>Unrestricted Grammar adalah grammar Tipe 0, dengan aturan α → β dan sisi kiri α memuat minimal satu nonterminal.</li>
              <li>Aturannya paling fleksibel: sisi kiri dapat terdiri dari beberapa simbol, dan panjang string dapat bertambah, tetap, maupun berkurang.</li>
              <li>Grammar Tipe 0 menghasilkan bahasa yang lebih luas daripada Regular, Context-Free, dan Context-Sensitive Grammar.</li>
              <li>Mesin yang setara adalah Turing Machine. Bahasanya recursively enumerable: anggotanya dikenali, tetapi mesin bisa tidak berhenti untuk string yang bukan anggota.</li>
            </ul>
            <p className="q">Semakin tinggi tipe grammar dalam Hierarki Chomsky, semakin fleksibel aturannya dan semakin kuat mesin yang diperlukan.</p>
          </div>
        </section>
      </main>
      <footer>Materi Teori Bahasa dan Otomata · Unrestricted Grammar (Tata Bahasa Tipe 0)</footer>
    </DerivationProvider>
  );
}
