Vue.component('app-modal', {
    template: `
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h3 class="modal-title">{{ modalData.title }}</h3>
                    <button class="modal-close" @click="$emit('close')">×</button>
                </div>
                
                <div class="modal-body">
                    <p>{{ modalData.message }}</p>
                </div>
                
                <div class="modal-footer">
                    <button class="btn btn-outline" @click="$emit('close')">
                        {{ modalData.cancelText || 'Batal' }}
                    </button>
                    <button class="btn btn-danger" @click="$emit('confirm', modalData.type, modalData.data)">
                        {{ modalData.confirmText || 'Konfirmasi' }}
                    </button>
                </div>
            </div>
        </div>
    `,
    props: {
        modalData: {
            type: Object,
            required: true
        }
    }
});