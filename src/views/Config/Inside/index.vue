<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { computed, ref } from 'vue'
import PageHeader from '@/components/PageHeader/index.vue'
import { useInsideConfig } from '@/store/insideConfig'
import { usePersonConfig } from '@/store/personConfig'
import { usePrizeConfig } from '@/store/prizeConfig'
import type { IPersonConfig } from '@/types/storeType'

const insideConfigStore = useInsideConfig()
const personConfigStore = usePersonConfig()
const prizeConfigStore = usePrizeConfig()

const { insideMap } = storeToRefs(insideConfigStore)
const { getAllPersonList } = storeToRefs(personConfigStore)
const { prizeConfig } = storeToRefs(prizeConfigStore)

const selectedPrizeId = ref<string>('')
const searchText = ref('')

const currentPrizeInsideList = computed(() => {
  if (!selectedPrizeId.value)
    return []
  return insideMap.value[selectedPrizeId.value] || []
})

const filteredPersonList = computed(() => {
  if (!searchText.value)
    return getAllPersonList.value
  return getAllPersonList.value.filter((person: IPersonConfig) =>
    person.name.includes(searchText.value)
    || person.department?.includes(searchText.value)
    || person.uid?.includes(searchText.value),
  )
})

function selectPrize(id: string | number) {
  selectedPrizeId.value = String(id)
}

function togglePerson(personId: string) {
  if (!selectedPrizeId.value)
    return

  const currentList = insideMap.value[selectedPrizeId.value] || []
  if (currentList.includes(personId)) {
    insideConfigStore.removeInside(selectedPrizeId.value, personId)
  }
  else {
    insideConfigStore.addInside(selectedPrizeId.value, personId)
  }
}
</script>

<template>
  <div class="h-full flex flex-col">
    <PageHeader title="操作配置" />

    <div class="flex flex-1 overflow-hidden gap-4 p-4">
      <!-- Left: Prize List -->
      <div class="w-1/3 bg-base-200 rounded-lg p-4 overflow-y-auto">
        <h3 class="text-lg font-bold mb-4">
          选择奖项
        </h3>
        <ul class="menu w-full p-0">
          <li v-for="prize in prizeConfig.prizeList" :key="prize.id">
            <a
              :class="{ active: String(prize.id) === selectedPrizeId }"
              @click="selectPrize(prize.id)"
            >
              <div class="flex justify-between w-full">
                <span>{{ prize.name }}</span>
                <span class="badge badge-sm">{{ (insideMap[String(prize.id)] || []).length }}人</span>
              </div>
            </a>
          </li>
        </ul>
      </div>

      <!-- Right: Person List -->
      <div class="w-2/3 bg-base-100 border border-base-200 rounded-lg p-4 flex flex-col">
        <div v-if="!selectedPrizeId" class="flex-1 flex items-center justify-center text-gray-500">
          请先选择左侧奖项
        </div>
        <template v-else>
          <div class="mb-4">
            <input
              v-model="searchText"
              type="text"
              placeholder="搜索姓名/部门/工号"
              class="input input-bordered w-full"
            >
          </div>
          <div class="flex-1 overflow-y-auto">
            <table class="table table-pin-rows">
              <thead>
                <tr>
                  <th>选择</th>
                  <th>姓名</th>
                  <th>部门</th>
                  <th>工号</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="person in filteredPersonList" :key="person.id">
                  <td>
                    <input
                      type="checkbox"
                      class="checkbox"
                      :checked="currentPrizeInsideList.includes(String(person.id))"
                      @change="togglePerson(String(person.id))"
                    >
                  </td>
                  <td>{{ person.name }}</td>
                  <td>{{ person.department }}</td>
                  <td>{{ person.uid }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>
