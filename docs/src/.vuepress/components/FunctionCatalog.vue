<script setup lang="ts">
import { computed } from "vue";
import { RouteLink } from "vuepress/client";
import { entryLabel, functionCategories } from "../config/functions.js";

const props = defineProps<{ category?: string }>();
const selected = computed(() => functionCategories.find((item) => item.id === props.category));
</script>

<template>
  <div v-if="selected" class="function-catalog">
    <section v-for="(section, index) in selected.sections" :key="section.title">
      <h2 :id="`function-section-${index + 1}`">{{ section.title }}</h2>
      <ul>
        <li v-for="entry in section.items" :key="entry.link">
          <RouteLink :to="entry.link">{{ entryLabel(entry) }}</RouteLink>
        </li>
      </ul>
    </section>
    <details v-if="selected.archived?.length" class="function-archive">
      <summary>历史功能（已下线）</summary>
      <p>以下功能已下线，保留旧版说明供查阅</p>
      <ul>
        <li v-for="entry in selected.archived" :key="entry.link">
          <RouteLink :to="entry.link">{{ entry.text }}</RouteLink>
        </li>
      </ul>
    </details>
  </div>
  <div v-else class="function-overview">
    <table>
      <thead>
        <tr><th>分类</th><th>可以做什么</th><th>聊天内菜单</th></tr>
      </thead>
      <tbody>
        <tr v-for="item in functionCategories" :key="item.id">
          <td><RouteLink :to="`/function/${item.id}/`">{{ item.title }}</RouteLink></td>
          <td>{{ item.description }}</td>
          <td><code>{{ item.command }}</code></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.function-catalog li {
  margin-block: 0.35rem;
}

.function-archive {
  margin-block: 2rem;
  padding: 0.8rem 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.5rem;
}

.function-archive summary {
  cursor: pointer;
  font-weight: 600;
}

.function-overview {
  overflow-x: auto;
}

.function-overview code {
  white-space: nowrap;
}

@media (max-width: 600px) {
  .function-overview table,
  .function-overview tbody {
    display: block;
    width: 100%;
  }

  .function-overview thead {
    display: none;
  }

  .function-overview tr {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    margin-bottom: 0.75rem;
    border: 1px solid var(--vp-c-divider);
    border-radius: 0.5rem;
  }

  .function-overview td {
    padding: 0.6rem;
    border: 0;
  }

  .function-overview td:first-child {
    font-weight: 600;
    white-space: nowrap;
  }

  .function-overview td:nth-child(2) {
    grid-row: 2;
    grid-column: 1 / -1;
    padding-top: 0;
  }

  .function-overview td:nth-child(3) {
    grid-row: 1;
    grid-column: 2;
  }
}
</style>
