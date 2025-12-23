// ================================
// FIREBASE CONFIG
// ================================
const firebaseConfig = {
  apiKey: "AIzaSyA13HmtSqCGB6mHuGsp0stH_1qVQjtg_v4",
  authDomain: "uasprojek-62b2f.firebaseapp.com",
  projectId: "uasprojek-62b2f",
  storageBucket: "uasprojek-62b2f.firebasestorage.app",
  messagingSenderId: "108170226338",
  appId: "1:108170226338:web:7f2257d3ec62218a4305fb",
  measurementId: "G-GTSHD6KYM7" // optional, bisa dihapus jika tidak dipakai
};

firebase.initializeApp(firebaseConfig);

// ================================
// Variabel Global
// ================================
let totalSemua = 0;
const LIMIT_BUDGET = 1000000; // Target Anggaran: 1 Juta

// ================================
// Fungsi Navigasi View
// ================================
function showLogin() {
    document.getElementById('landing-view').classList.add('hidden');
    document.getElementById('login-view').classList.remove('hidden');
}

function showLanding() {
    document.getElementById('login-view').classList.add('hidden');
    document.getElementById('landing-view').classList.remove('hidden');
}

// ================================
// Login / Logout
// ================================
document.getElementById('btn-login').onclick = function() {
    const provider = new firebase.auth.GoogleAuthProvider();
    firebase.auth().signInWithPopup(provider).catch((err) => { 
        alert("Gagal login: " + err.message); 
    });
};

function logout() { 
    firebase.auth().signOut().then(() => { 
        location.reload(); 
    });
}

// ================================
// Firebase Auth State Change
// ================================
firebase.auth().onAuthStateChanged((user) => {
    if (user) {
        document.getElementById('landing-view').classList.add('hidden');
        document.getElementById('login-view').classList.add('hidden');
        document.getElementById('app-view').classList.remove('hidden');
        document.getElementById('user-name').innerText = "Halo, HematYuk!";
        document.getElementById('user-photo').src = user.photoURL;
    }
});

// ================================
// Fungsi Tambah / Hapus Catatan
// ================================
function tambahCatatan() {
    const item = document.getElementById('item').value;
    const amount = document.getElementById('amount').value;
    const category = document.getElementById('category').value;

    if (item && amount) {
        const list = document.getElementById('list-pengeluaran');
        const li = document.createElement('li');
        const idUnik = Date.now();
        
        li.setAttribute('id', idUnik);
        li.className = "item-list";
        li.innerHTML = `
            <div>
                <span class="nama-barang">${item}</span>
                <span class="cat-tag">${category}</span>
            </div>
            <div style="text-align:right">
                <strong>Rp ${parseInt(amount).toLocaleString()}</strong><br>
                <button class="btn-del" onclick="hapusItem(${idUnik}, ${amount})">Hapus</button>
            </div>
        `;
        
        list.prepend(li);
        totalSemua += parseInt(amount);
        updateUI();

        document.getElementById('item').value = "";
        document.getElementById('amount').value = "";
    }
}

function hapusItem(id, harga) {
    document.getElementById(id).remove();
    totalSemua -= harga;
    updateUI();
}

// ================================
// Update Dashboard & Progress Bar
// ================================
function updateUI() {
    document.getElementById('total-display').innerText = "Rp " + totalSemua.toLocaleString();
    
    // Update Progress Bar
    let persen = (totalSemua / LIMIT_BUDGET) * 100;
    if (persen > 100) persen = 100;
    const bar = document.getElementById('progress-bar');
    bar.style.width = persen + "%";
    
    // Ganti warna jika melebihi budget
    bar.style.background = totalSemua > LIMIT_BUDGET ? "#d32f2f" : "#2e7d32";
    document.getElementById('budget-status').innerText = totalSemua > LIMIT_BUDGET ? "Over Budget!" : "Budget: Rp 1.000.000";
}

// ================================
// Filter Pencarian
// ================================
function filterRiwayat() {
    const input = document.getElementById('search-input').value.toLowerCase();
    const items = document.getElementsByClassName('item-list');
    
    for (let i = 0; i < items.length; i++) {
        const text = items[i].getElementsByClassName('nama-barang')[0].innerText.toLowerCase();
        items[i].style.display = text.includes(input) ? "flex" : "none";
    }
}

// ================================
// Salin Laporan
// ================================
function salinLaporan() {
    const teks = `Laporan HematYuk!\nTotal Pengeluaran: Rp ${totalSemua.toLocaleString()}`;
    navigator.clipboard.writeText(teks);
    alert("Laporan berhasil disalin!");
}
