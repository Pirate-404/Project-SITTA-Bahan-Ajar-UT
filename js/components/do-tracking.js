Vue.component('do-tracking', {
    template: `
        <div class="tracking-management">
            <div class="card">
                <h2>Tracking Delivery Order</h2>
                
                <!-- Search Section -->
                <div class="filter-section">
                    <div class="form-row" style="display: grid; grid-template-columns: 1fr auto; gap: 1rem; align-items: end;">
                        <div class="form-group">
                            <label class="form-label">Cari Berdasarkan DO atau NIM</label>
                            <input 
                                type="text" 
                                class="form-control" 
                                v-model="searchQuery"
                                placeholder="Masukkan nomor DO atau NIM..."
                                @keyup.enter="searchTracking"
                                @keyup.esc="resetSearch">
                        </div>
                        <div class="form-group">
                            <button class="btn btn-primary" @click="searchTracking">
                                Cari
                            </button>
                            <button class="btn btn-outline ml-2" @click="resetSearch">
                                Reset
                            </button>
                        </div>
                    </div>
                </div>
                
                <!-- Add New DO -->
                <div class="card">
                    <div class="d-flex justify-between align-center mb-3">
                        <h3>Tambah Delivery Order Baru</h3>
                        <button class="btn btn-primary" @click="showAddForm = !showAddForm">
                            {{ showAddForm ? 'Batal' : 'Tambah DO' }}
                        </button>
                    </div>
                    
                    <form v-if="showAddForm" @submit.prevent="addNewTracking" class="mt-3">
                        <div class="form-row" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem;">
                            <div class="form-group">
                                <label class="form-label">NIM</label>
                                <input type="text" class="form-control" v-model="newTracking.nim" required>
                            </div>
                            
                            <div class="form-group">
                                <label class="form-label">Nama Lengkap</label>
                                <input type="text" class="form-control" v-model="newTracking.nama" required>
                            </div>
                            
                            <div class="form-group">
                                <label class="form-label">Ekspedisi</label>
                                <select class="form-control form-select" v-model="newTracking.ekspedisi" required>
                                    <option value="">Pilih Ekspedisi</option>
                                    <option value="JNE">JNE Regular</option>
                                    <option value="JNE-EXP">JNE Express</option>
                                </select>
                            </div>
                            
                            <div class="form-group">
                                <label class="form-label">Paket</label>
                                <select class="form-control form-select" v-model="newTracking.paket" required>
                                    <option value="">Pilih Paket</option>
                                    <option v-for="paket in paketData" :key="paket.kode" :value="paket.kode">
                                        {{ paket.nama }}
                                    </option>
                                </select>
                            </div>
                            
                            <div class="form-group">
                                <label class="form-label">Total Harga</label>
                                <input type="number" class="form-control" v-model="newTracking.total" required>
                            </div>
                        </div>
                        
                        <div class="form-actions mt-3">
                            <button type="submit" class="btn btn-success">Simpan DO</button>
                        </div>
                    </form>
                </div>
                
                <!-- Tracking Results -->
                <div class="card mt-3">
                    <h3>Hasil Pencarian</h3>
                    
                    <div v-if="searchResults.length === 0 && !searchQuery" class="text-center mt-3">
                        <p>Gunakan form pencarian di atas untuk melihat tracking DO.</p>
                    </div>
                    
                    <div v-else-if="searchResults.length === 0" class="text-center mt-3">
                        <p>Tidak ditemukan data tracking untuk "{{ searchQuery }}"</p>
                    </div>
                    
                    <div v-else>
                        <div v-for="(result, index) in searchResults" :key="index" class="tracking-card card mt-3">
                            <div class="tracking-header">
                                <h4>DO: {{ Object.keys(result)[0] }}</h4>
                                <status-badge 
                                    :qty="result[Object.keys(result)[0]].status === 'Selesai' ? 1 : 0" 
                                    :safety="1">
                                </status-badge>
                            </div>
                            
                            <div class="tracking-info">
                                <p><strong>NIM:</strong> {{ result[Object.keys(result)[0]].nim }}</p>
                                <p><strong>Nama:</strong> {{ result[Object.keys(result)[0]].nama }}</p>
                                <p><strong>Status:</strong> {{ result[Object.keys(result)[0]].status }}</p>
                                <p><strong>Ekspedisi:</strong> {{ result[Object.keys(result)[0]].ekspedisi }}</p>
                                <p><strong>Tanggal Kirim:</strong> {{ formatDate(result[Object.keys(result)[0]].tanggalKirim) }}</p>
                                <p><strong>Paket:</strong> {{ result[Object.keys(result)[0]].paket }}</p>
                                <p><strong>Total:</strong> {{ formatCurrency(result[Object.keys(result)[0]].total) }}</p>
                            </div>
                            
                            <div class="tracking-timeline mt-3">
                                <h5>Riwayat Perjalanan</h5>
                                <div class="timeline">
                                    <div v-for="(perjalanan, pIndex) in result[Object.keys(result)[0]].perjalanan" 
                                         :key="pIndex" 
                                         class="timeline-item">
                                        <div class="timeline-marker"></div>
                                        <div class="timeline-content">
                                            <strong>{{ formatDateTime(perjalanan.waktu) }}</strong>
                                            <p>{{ perjalanan.keterangan }}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Add Progress Form -->
                            <div class="card mt-3">
                                <h5>Tambah Progress Pengiriman</h5>
                                <form @submit.prevent="addProgress(result)" class="mt-2">
                                    <div class="form-group">
                                        <label class="form-label">Keterangan</label>
                                        <input type="text" class="form-control" v-model="progressData[Object.keys(result)[0]]" 
                                               placeholder="Masukkan keterangan progress..." required>
                                    </div>
                                    <button type="submit" class="btn btn-primary btn-sm">
                                        Tambah Progress
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `,
    props: {
        trackingData: {
            type: Array,
            required: true
        },
        paketData: {
            type: Array,
            required: true
        }
    },
    data() {
        return {
            searchQuery: '',
            searchResults: [],
            showAddForm: false,
            newTracking: {
                nim: '',
                nama: '',
                ekspedisi: '',
                paket: '',
                total: 0
            },
            progressData: {}
        };
    },
    methods: {
        formatCurrency(amount) {
            return ApiService.formatCurrency(amount);
        },
        
        formatDate(dateString) {
            return ApiService.formatDate(dateString);
        },
        
        formatDateTime(dateTimeString) {
            return ApiService.formatDateTime(dateTimeString);
        },
        
        searchTracking() {
            if (!this.searchQuery.trim()) {
                this.searchResults = [...this.trackingData];
                return;
            }
            
            const query = this.searchQuery.toLowerCase().trim();
            this.searchResults = this.trackingData.filter(tracking => {
                const doNumber = Object.keys(tracking)[0];
                const data = tracking[doNumber];
                
                return doNumber.toLowerCase().includes(query) || 
                       data.nim.toLowerCase().includes(query);
            });
        },
        
        resetSearch() {
            this.searchQuery = '';
            this.searchResults = [];
        },
        
        addNewTracking() {
            if (!this.newTracking.nim || !this.newTracking.nama || !this.newTracking.ekspedisi || 
                !this.newTracking.paket || !this.newTracking.total) {
                alert('Harap lengkapi semua field yang diperlukan');
                return;
            }
            
            // Generate nomor DO 
            const currentYear = new Date().getFullYear();
            const sequence = this.trackingData.length + 1;
            const doNumber = `DO${currentYear}-${sequence.toString().padStart(3, '0')}`;
            
            const newTrackingData = {
                [doNumber]: {
                    nim: this.newTracking.nim,
                    nama: this.newTracking.nama,
                    status: 'Dalam Perjalanan',
                    ekspedisi: this.newTracking.ekspedisi,
                    tanggalKirim: new Date().toISOString().split('T')[0],
                    paket: this.newTracking.paket,
                    total: this.newTracking.total,
                    perjalanan: [{
                        waktu: new Date().toISOString().replace('T', ' ').substring(0, 19),
                        keterangan: 'Penerimaan di Loket: UT PUSAT'
                    }]
                }
            };
            
            this.$emit('add-tracking', newTrackingData);
            
            // Reset form
            this.newTracking = {
                nim: '',
                nama: '',
                ekspedisi: '',
                paket: '',
                total: 0
            };
            this.showAddForm = false;
        },
        
        addProgress(tracking) {
            const doNumber = Object.keys(tracking)[0];
            const keterangan = this.progressData[doNumber];
            
            if (!keterangan) return;
            
            const newProgress = {
                waktu: new Date().toISOString().replace('T', ' ').substring(0, 19),
                keterangan: keterangan
            };
            
            tracking[doNumber].perjalanan.push(newProgress);
            this.progressData[doNumber] = '';
            
            this.$emit('update-tracking', tracking);
        }
    },
    mounted() {
        // inisialisasi data tracking
        this.trackingData.forEach(tracking => {
            const doNumber = Object.keys(tracking)[0];
            this.progressData[doNumber] = '';
        });
    }
});