<script setup lang="ts">
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import PageHeader from '@/components/PageHeader/index.vue'
import useStore from '@/store'

const { prizeConfig, personConfig, insideConfig } = useStore()
const { getPrizeConfig: prizeList } = storeToRefs(prizeConfig)
const { getAllPersonList } = storeToRefs(personConfig)
const { insideMap } = storeToRefs(insideConfig)
const { updateInside } = insideConfig

const selectedPrizeId = ref('')
const searchTerm = ref('')

const currentInsideList = computed({
    get: () => insideConfig.getInsideList(selectedPrizeId.value),
    set: (val) => updateInside(selectedPrizeId.value, val),
})

const filteredPersonList = computed(() => {
    if (!searchTerm.value)
        return getAllPersonList.value
    return getAllPersonList.value.filter(p =>
        p.name.includes(searchTerm.value)
        || p.uid.includes(searchTerm.value)
        || p.department.includes(searchTerm.value)
        || p.identity.includes(searchTerm.value),
    )
})

const selectPrize = (id: number | string) => {
    selectedPrizeId.value = id.toString()
}

const togglePerson = (id: number) => {
    if (!selectedPrizeId.value)
        return
    const idStr = id.toString()
    const list = [...currentInsideList.value]
    const index = list.indexOf(idStr)
    if (index > -1) {
        list.splice(index, 1)
    }
    else {
        list.push(idStr)
    }
    updateInside(selectedPrizeId.value, list)
}
</script>

<template>
  <div class="h-full flex flex-col">
    <PageHeader title="操作配置" />
    <div class="flex flex-1 gap-4 p-4 overflow-hidden">
      <!-- Prize List -->
      <div class="w-1/4 bg-base-200 rounded-box p-4 overflow-y-auto">
        <h3 class="font-bold mb-4">
          奖项列表
        </h3>
        <ul class="menu w-full p-0">
          <li v-for="prize in prizeList" :key="prize.id">
            <a
              :class="{ active: selectedPrizeId === prize.id.toString() }"
              @click="selectPrize(prize.id)"
            >
              {{ prize.name }}
              <span v-if="insideMap[prize.id.toString()]?.length" class="badge badge-sm">
                {{ insideMap[prize.id.toString()].length }}
              </span>
            </a>
          </li>
        </ul>
      </div>

      <!-- Person List -->
      <div v-if="selectedPrizeId" class="flex-1 bg-base-200 rounded-box p-4 flex flex-col overflow-hidden">
        <div class="flex justify-between items-center mb-4">
          <h3 class="font-bold">
            选择操作人员 (当前选中: {{ currentInsideList.length }})
          </h3>
          <input
            v-model="searchTerm"
            type="text"
            placeholder="搜索人员..."
            class="input input-bordered input-sm w-full max-w-xs"
          >
        </div>

        <div class="flex-1 overflow-y-auto">
          <table class="table table-pin-rows">
            <thead>
              <tr>
                <th>选择</th>
                <th>姓名</th>
                <th>工号/ID</th>
                <th>部门</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="person in filteredPersonList"
                :key="person.id"
                class="hover cursor-pointer"
                @click="togglePerson(person.id)"
              >
                <td>
                  <input
                    type="checkbox"
                    class="checkbox checkbox-primary"
                    :checked="currentInsideList.includes(person.id.toString())"
                  >
                </td>
                <td>{{ person.name }}</td>
                <td>{{ person.uid }}</td>
                <td>{{ person.department }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div v-else class="flex-1 bg-base-200 rounded-box p-4 flex items-center justify-center text-base-content/50">
        请先选择一个奖项
      </div>
    </div>
  </div>
</template>
