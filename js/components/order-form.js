Vue.component('order-form', {
    template: `
        <div class="order-management">
            <div class="card">
                <h2>Form Pemesanan Bahan Ajar</h2>
                
                <form @submit.prevent="submitOrder" class="mt-3">
                    <div class="form-row" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem;">
                        <div class="form-group">
                            <label class="form-label">NIM</label>
                            <input type="text" class="form-control" v-model="orderData.nim" required>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Nama Lengkap</label>
                            <input type="text" class="form-control" v-model="orderData.nama" required>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">UPBJJ</label>
                            <select class="form-control form-select" v-model="orderData.upbjj" required>
                                <option value="">Pilih UPBJJ</option>
                                <option v-for="upbjj in upbjjList" :key="upbjj" :value="upbjj">
                                    {{ upbjj }}
                                </option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Ekspedisi</label>
                            <select class="form-control form-select" v-model="orderData.ekspedisi" required>
                                <option value="">Pilih Ekspedisi</option>
                                <option v-for="pengiriman in pengirimanList" :key="pengiriman.kode" :value="pengiriman.kode">
                                    {{ pengiriman.nama }}
                                </option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Paket Bahan Ajar</label>
                            <select class="form-control form-select" v-model="orderData.paket" required @change="updatePaketInfo">
                                <option value="">Pilih Paket</option>
                                <option v-for="paket in paketData" :key="paket.kode" :value="paket.kode">
                                    {{ paket.kode }} - {{ paket.nama }}
                                </option>
                            </select>
                        </div>
                    </div>
                    
                    <!-- Paket Information -->
                    <div v-if="selectedPaket" class="card mt-3">
                        <h4>Detail Paket: {{ selectedPaket.nama }}</h4>
                        <p><strong>Isi Paket:</strong> {{ selectedPaket.isi.join(', ') }}</p>
                        <p><strong>Total Harga:</strong> {{ formatCurrency(selectedPaket.harga) }}</p>
                    </div>
                    
                    <!-- Order Summary -->
                    <div class="card mt-3">
                        <h4>Ringkasan Pesanan</h4>
                        <div class="order-summary">
                            <p><strong>Tanggal Kirim:</strong> {{ currentDate }}</p>
                            <p><strong>Total yang harus dibayar:</strong> {{ formatCurrency(orderData.total) }}</p>
                        </div>
                    </div>
                    
                    <div class="form-actions mt-3">
                        <button type="reset" class="btn btn-outline">Reset</button>
                        <button type="submit" class="btn btn-success">Buat Pesanan</button>
                    </div>
                </form>
            </div>
        </div>
    `,
    props: {
        paketData: {
            type: Array,
            required: true
        },
        upbjjList: {
            type: Array,
            required: true
        },
        pengirimanList: {
            type: Array,
            required: true
        }
    },
    data() {
        return {
            orderData: {
                nim: '',
                nama: '',
                upbjj: '',
                ekspedisi: '',
                paket: '',
                total: 0
            },
            selectedPaket: null
        };
    },
    computed: {
        currentDate() {
            return ApiService.formatDate(new Date());
        }
    },
    methods: {
        formatCurrency(amount) {
            return ApiService.formatCurrency(amount);
        },
        
        updatePaketInfo() {
            this.selectedPaket = this.paketData.find(p => p.kode === this.orderData.paket) || null;
            if (this.selectedPaket) {
                this.orderData.total = this.selectedPaket.harga;
            } else {
                this.orderData.total = 0;
            }
        },
        
        submitOrder() {
            // Validate form
            if (!this.orderData.nim || !this.orderData.nama || !this.orderData.upbjj || 
                !this.orderData.ekspedisi || !this.orderData.paket) {
                alert('Harap lengkapi semua field yang diperlukan');
                return;
            }
            
            // Add tanggalKirim to order data
            this.orderData.tanggalKirim = new Date().toISOString().split('T')[0];
            
            this.$emit('submit-order', this.orderData);
            
            // Reset form
            this.orderData = {
                nim: '',
                nama: '',
                upbjj: '',
                ekspedisi: '',
                paket: '',
                total: 0
            };
            this.selectedPaket = null;
        }
    }
});