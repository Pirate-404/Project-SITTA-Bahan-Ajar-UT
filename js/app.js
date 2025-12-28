// Inisialisasi Vue App
const app = new Vue({
    el: '#app',
    data: {
        activeTab: 'stok',
        showModal: false,
        modalData: {},
        stokData: [],
        upbjjList: [],
        kategoriList: [],
        pengirimanList: [],
        paketData: [],
        trackingData: []
    },
    async created() {
        await this.loadData();
    },
    methods: {
        async loadData() {
            try {
                const data = await ApiService.getData();
                this.stokData = data.stok || [];
                this.upbjjList = data.upbjjList || [];
                this.kategoriList = data.kategoriList || [];
                this.pengirimanList = data.pengirimanList || [];
                this.paketData = data.paket || [];
                this.trackingData = data.tracking || [];
            } catch (error) {
                console.error('Error loading data:', error);
                this.showNotification('Gagal memuat data', 'error');
            }
        },
        
        handleUpdateStok(updatedStok) {
            const index = this.stokData.findIndex(item => item.kode === updatedStok.kode);
            if (index !== -1) {
                this.stokData.splice(index, 1, updatedStok);
                this.showNotification('Stok berhasil diperbarui', 'success');
            }
        },
        
        handleDeleteStok(kode) {
            this.modalData = {
                type: 'confirm',
                title: 'Konfirmasi Hapus',
                message: `Apakah Anda yakin ingin menghapus bahan ajar dengan kode ${kode}?`,
                confirmText: 'Hapus',
                cancelText: 'Batal',
                data: kode
            };
            this.showModal = true;
        },
        
        handleAddStok(newStok) {
            // Cek jika kode Bahan Ajar sudah ada
            if (this.stokData.some(item => item.kode === newStok.kode)) {
                this.showNotification('Kode bahan ajar sudah ada', 'error');
                return;
            }
            
            this.stokData.push(newStok);
            this.showNotification('Bahan ajar berhasil ditambahkan', 'success');
        },
        
        handleSubmitOrder(orderData) {
            // Generate nomer DO otomatis
            const currentYear = new Date().getFullYear();
            const lastDO = this.trackingData[this.trackingData.length - 1];
            let sequence = 1;
            
            if (lastDO && lastDO[`DO${currentYear}-000${sequence}`]) {
                sequence = Object.keys(lastDO).length + 1;
            }
            
            const doNumber = `DO${currentYear}-${sequence.toString().padStart(3, '0')}`;
            
            const newTracking = {
                [doNumber]: {
                    nim: orderData.nim,
                    nama: orderData.nama,
                    status: 'Dalam Perjalanan',
                    ekspedisi: orderData.ekspedisi,
                    tanggalKirim: orderData.tanggalKirim,
                    paket: orderData.paket,
                    total: orderData.total,
                    perjalanan: [{
                        waktu: new Date().toISOString().replace('T', ' ').substring(0, 19),
                        keterangan: 'Penerimaan di Loket: UT PUSAT'
                    }]
                }
            };
            
            this.trackingData.push(newTracking);
            this.showNotification(`Pesanan berhasil dibuat dengan DO: ${doNumber}`, 'success');
        },
        
        handleAddTracking(newTracking) {
            this.trackingData.push(newTracking);
            this.showNotification('Status tracking berhasil ditambahkan', 'success');
        },
        
        handleUpdateTracking(updatedTracking) {
            // implementasi update tracking 
            this.showNotification('Tracking berhasil diperbarui', 'success');
        },
        
        handleModalConfirm(action, data) {
            if (action === 'delete' && data) {
                const index = this.stokData.findIndex(item => item.kode === data);
                if (index !== -1) {
                    this.stokData.splice(index, 1);
                    this.showNotification('Bahan ajar berhasil dihapus', 'success');
                }
            }
            this.showModal = false;
        },
        
        showNotification(message, type = 'info') {
            // notif simoel
            const notification = document.createElement('div');
            notification.className = `notification notification-${type}`;
            notification.textContent = message;
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 1rem 1.5rem;
                border-radius: 8px;
                color: white;
                font-weight: 600;
                z-index: 1001;
                animation: slideInRight 0.3s ease;
            `;
            
            if (type === 'success') {
                notification.style.background = 'linear-gradient(135deg, #27ae60, #219a52)';
            } else if (type === 'error') {
                notification.style.background = 'linear-gradient(135deg, #e74c3c, #c0392b)';
            } else {
                notification.style.background = 'linear-gradient(135deg, #3498db, #2980b9)';
            }
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.style.animation = 'slideOutRight 0.3s ease';
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 300);
            }, 3000);
        }
    }
});

// animasi notif
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);