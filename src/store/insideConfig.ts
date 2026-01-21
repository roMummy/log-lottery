import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useInsideConfig = defineStore('insideConfig', {
    state: () => ({
        insideMap: {} as Record<string, string[]>
    }),
    actions: {
        getInsideList(prizeId: string) {
            return this.insideMap[prizeId] || []
        },
        addInside(prizeId: string, personId: string) {
            if (!this.insideMap[prizeId]) {
                this.insideMap[prizeId] = []
            }
            if (!this.insideMap[prizeId].includes(personId)) {
                this.insideMap[prizeId].push(personId)
            }
        },
        removeInside(prizeId: string, personId: string) {
            if (this.insideMap[prizeId]) {
                this.insideMap[prizeId] = this.insideMap[prizeId].filter((id: string) => id !== personId)
            }
        },
        updateInside(prizeId: string, personIds: string[]) {
            this.insideMap[prizeId] = personIds
        }
    },
    persist: {
        enabled: true,
        strategies: [
            {
                storage: localStorage,
                key: 'insideConfig',
                paths: ['insideMap'],
            },
        ],
    },
})
