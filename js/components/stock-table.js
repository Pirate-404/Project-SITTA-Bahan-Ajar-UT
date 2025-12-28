Vue.component('ba-stock-table', {
    template: `
        <div class="stock-management">
            <div class="card">
                <div class="d-flex justify-between align-center mb-3">
                    <h2>Manajemen Stok Bahan Ajar</h2>
                    <button class="btn btn-primary" @click="showAddForm = !showAddForm">
                        {{ showAddForm ? 'Batal' : 'Tambah Stok' }}
                    </button>
                </div>
                
                <!-- Add Stock Form -->
                <div v-if="showAddForm" class="card mb-3">
                    <h3 class="mb-3">Tambah Bahan Ajar Baru</h3>
                    <form @submit.prevent="addNewStock" @keyup.enter="addNewStock">
                        <div class="form-row" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
                            <div class="form-group">
                                <label class="form-label">Kode</label>
                                <input type="text" class="form-control" v-model="newStock.kode" required>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Judul</label>
                                <input type="text" class="form-control" v-model="newStock.judul" required>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Kategori</label>
                                <select class="form-control form-select" v-model="newStock.kategori" required>
                                    <option value="">Pilih Kategori</option>
                                    <option v-for="kategori in kategoriList" :key="kategori" :value="kategori">
                                        {{ kategori }}
                                    </option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label class="form-label">UPBJJ</label>
                                <select class="form-control form-select" v-model="newStock.upbjj" required>
                                    <option value="">Pilih UPBJJ</option>
                                    <option v-for="upbjj in upbjjList" :key="upbjj" :value="upbjj">
                                        {{ upbjj }}
                                    </option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Lokasi Rak</label>
                                <input type="text" class="form-control" v-model="newStock.lokasiRak" required>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Harga</label>
                                <input type="number" class="form-control" v-model="newStock.harga" required>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Quantity</label>
                                <input type="number" class="form-control" v-model="newStock.qty" required>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Safety Stock</label>
                                <input type="number" class="form-control" v-model="newStock.safety" required>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Catatan (HTML)</label>
                                <input type="text" class="form-control" v-model="newStock.catatanHTML">
                            </div>
                        </div>
                        <div class="form-actions">
                            <button type="submit" class="btn btn-success">Simpan</button>
                        </div>
                    </form>
                </div>
                
                <!-- Filters -->
                <div class="filter-section">
                    <h3 class="mb-3">Filter & Sortir</h3>
                    <div class="filter-row">
                        <div class="form-group">
                            <label class="form-label">UPBJJ</label>
                            <select class="form-control form-select" v-model="filters.upbjj">
                                <option value="">Semua UPBJJ</option>
                                <option v-for="upbjj in upbjjList" :key="upbjj" :value="upbjj">
                                    {{ upbjj }}
                                </option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Kategori</label>
                            <select class="form-control form-select" v-model="filters.kategori" :disabled="!filters.upbjj">
                                <option value="">Semua Kategori</option>
                                <option v-for="kategori in filteredKategoriList" :key="kategori" :value="kategori">
                                    {{ kategori }}
                                </option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Status Stok</label>
                            <select class="form-control form-select" v-model="filters.status">
                                <option value="">Semua Status</option>
                                <option value="menipis">Stok Menipis</option>
                                <option value="kosong">Stok Kosong</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Urutkan Berdasarkan</label>
                            <select class="form-control form-select" v-model="sortBy">
                                <option value="judul">Judul</option>
                                <option value="qty">Stok</option>
                                <option value="harga">Harga</option>
                            </select>
                        </div>
                    </div>
                    
                    <div class="filter-actions">
                        <button class="btn btn-outline" @click="resetFilters">
                            Reset Filter
                        </button>
                    </div>
                </div>
                
                <!-- Stock Table -->
                <div class="table-responsive">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th @click="sortBy = 'kode'">Kode</th>
                                <th @click="sortBy = 'judul'">Judul Mata Kuliah</th>
                                <th>Kategori</th>
                                <th>UPBJJ</th>
                                <th>Lokasi Rak</th>
                                <th @click="sortBy = 'harga'">Harga</th>
                                <th @click="sortBy = 'qty'">Stok</th>
                                <th>Safety Stock</th>
                                <th>Status</th>
                                <th>Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="item in filteredAndSortedStok" :key="item.kode">
                                <td>{{ item.kode }}</td>
                                <td>{{ item.judul }}</td>
                                <td>{{ item.kategori }}</td>
                                <td>{{ item.upbjj }}</td>
                                <td>{{ item.lokasiRak }}</td>
                                <td>{{ formatCurrency(item.harga) }}</td>
                                <td>{{ item.qty }} buah</td>
                                <td>{{ item.safety }} buah</td>
                                <td>
                                    <div class="tooltip-container">
                                        <status-badge :qty="item.qty" :safety="item.safety"></status-badge>
                                        <div class="tooltip" v-html="item.catatanHTML"></div>
                                    </div>
                                </td>
                                <td>
                                    <div class="action-buttons">
                                        <button class="btn btn-warning btn-sm" @click="editStock(item)">
                                            Edit
                                        </button>
                                        <button class="btn btn-danger btn-sm" @click="$emit('delete-stok', item.kode)">
                                            Hapus
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    
                    <div v-if="filteredAndSortedStok.length === 0" class="text-center mt-3">
                        <p>Tidak ada data stok yang sesuai dengan filter.</p>
                    </div>
                </div>
            </div>
            
            <!-- Edit Modal -->
            <div v-if="editingStock" class="modal-overlay" @click.self="editingStock = null">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3 class="modal-title">Edit Stok Bahan Ajar</h3>
                        <button class="modal-close" @click="editingStock = null">×</button>
                    </div>
                    
                    <form @submit.prevent="updateStock" @keyup.enter="updateStock">
                        <div class="form-group">
                            <label class="form-label">Kode</label>
                            <input type="text" class="form-control" v-model="editingStock.kode" readonly>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Judul</label>
                            <input type="text" class="form-control" v-model="editingStock.judul" required>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Kategori</label>
                            <select class="form-control form-select" v-model="editingStock.kategori" required>
                                <option v-for="kategori in kategoriList" :key="kategori" :value="kategori">
                                    {{ kategori }}
                                </option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">UPBJJ</label>
                            <select class="form-control form-select" v-model="editingStock.upbjj" required>
                                <option v-for="upbjj in upbjjList" :key="upbjj" :value="upbjj">
                                    {{ upbjj }}
                                </option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Lokasi Rak</label>
                            <input type="text" class="form-control" v-model="editingStock.lokasiRak" required>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Harga</label>
                            <input type="number" class="form-control" v-model="editingStock.harga" required>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Quantity</label>
                            <input type="number" class="form-control" v-model="editingStock.qty" required>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Safety Stock</label>
                            <input type="number" class="form-control" v-model="editingStock.safety" required>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Catatan (HTML)</label>
                            <input type="text" class="form-control" v-model="editingStock.catatanHTML">
                        </div>
                        
                        <div class="modal-footer">
                            <button type="button" class="btn btn-outline" @click="editingStock = null">
                                Batal
                            </button>
                            <button type="submit" class="btn btn-primary">
                                Simpan Perubahan
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `,
    props: {
        stokData: {
            type: Array,
            required: true
        },
        upbjjList: {
            type: Array,
            required: true
        },
        kategoriList: {
            type: Array,
            required: true
        }
    },
    data() {
        return {
            showAddForm: false,
            editingStock: null,
            filters: {
                upbjj: '',
                kategori: '',
                status: ''
            },
            sortBy: 'judul',
            newStock: {
                kode: '',
                judul: '',
                kategori: '',
                upbjj: '',
                lokasiRak: '',
                harga: 0,
                qty: 0,
                safety: 0,
                catatanHTML: ''
            }
        };
    },
    computed: {
        filteredKategoriList() {
            if (!this.filters.upbjj) return this.kategoriList;
            
            const stokByUpbjj = this.stokData.filter(item => item.upbjj === this.filters.upbjj);
            const kategoriSet = new Set(stokByUpbjj.map(item => item.kategori));
            return Array.from(kategoriSet);
        },
        
        filteredAndSortedStok() {
            let filtered = this.stokData;
            
            // untuk UPBJJ filter
            if (this.filters.upbjj) {
                filtered = filtered.filter(item => item.upbjj === this.filters.upbjj);
            }
            
            // untuk kategori filter
            if (this.filters.kategori) {
                filtered = filtered.filter(item => item.kategori === this.filters.kategori);
            }
            
            // untuk status filter
            if (this.filters.status) {
                if (this.filters.status === 'menipis') {
                    filtered = filtered.filter(item => item.qty > 0 && item.qty < item.safety);
                } else if (this.filters.status === 'kosong') {
                    filtered = filtered.filter(item => item.qty === 0);
                }
            }
            
            // untuk sorting
            filtered = filtered.sort((a, b) => {
                if (this.sortBy === 'judul') {
                    return a.judul.localeCompare(b.judul);
                } else {
                    return a[this.sortBy] - b[this.sortBy];
                }
            });
            
            return filtered;
        }
    },
    
    methods: {
        formatCurrency(amount) {
            return ApiService.formatCurrency(amount);
        },
        
        resetFilters() {
            this.filters = {
                upbjj: '',
                kategori: '',
                status: ''
            };
            this.sortBy = 'judul';
        },
        
        editStock(stock) {
            this.editingStock = { ...stock };
        },
        
        updateStock() {
            if (this.editingStock) {
                this.$emit('update-stok', this.editingStock);
                this.editingStock = null;
            }
        },
        
        addNewStock() {
            // validasi
            if (!this.newStock.kode || !this.newStock.judul || !this.newStock.kategori || 
                !this.newStock.upbjj || !this.newStock.lokasiRak) {
                return;
            }
            
            this.$emit('add-stok', { ...this.newStock });
            
            // Reset form
            this.newStock = {
                kode: '',
                judul: '',
                kategori: '',
                upbjj: '',
                lokasiRak: '',
                harga: 0,
                qty: 0,
                safety: 0,
                catatanHTML: ''
            };
            
            this.showAddForm = false;
        }
    }
});