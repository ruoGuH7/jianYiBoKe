<template>
  <el-pagination
    v-model:current-page="currentPageModel"
    v-model:page-size="pageSizeModel"
    :page-sizes="pageSizes"
    :total="total"
    layout="total, sizes, prev, pager, next, jumper"
    @size-change="handleSizeChange"
    @current-change="handlePageChange"
    style="margin-top: 20px; justify-content: center;"
  />
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  currentPage: { type: Number, required: true },
  pageSize: { type: Number, required: true },
  total: { type: Number, default: 0 },
  pageSizes: { type: Array, default: () => [5, 10, 20, 50] }
})

const emit = defineEmits(['update:currentPage', 'update:pageSize', 'change'])

const currentPageModel = computed({
  get: () => props.currentPage,
  set: (val) => emit('update:currentPage', val)
})
const pageSizeModel = computed({
  get: () => props.pageSize,
  set: (val) => emit('update:pageSize', val)
})

function handleSizeChange() {
  emit('change')
}
function handlePageChange() {
  emit('change')
}
</script>
