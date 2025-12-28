Vue.component('status-badge', {
    template: `
        <span class="status-badge" :class="statusClass">
            <span v-if="status === 'aman'" class="status-icon">✓</span>
            <span v-else-if="status === 'menipis'" class="status-icon">⚠</span>
            <span v-else class="status-icon">✗</span>
            {{ statusText }}
        </span>
    `,
    props: {
        qty: {
            type: Number,
            required: true
        },
        safety: {
            type: Number,
            required: true
        }
    },
    computed: {
        status() {
            if (this.qty === 0) return 'kosong';
            if (this.qty < this.safety) return 'menipis';
            return 'aman';
        },
        statusClass() {
            return {
                'status-aman': this.status === 'aman',
                'status-menipis': this.status === 'menipis',
                'status-kosong': this.status === 'kosong'
            };
        },
        statusText() {
            const texts = {
                'aman': 'Aman',
                'menipis': 'Menipis',
                'kosong': 'Kosong'
            };
            return texts[this.status];
        }
    }
});