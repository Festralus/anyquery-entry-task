<template>
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g opacity="0.3">
      <g opacity="0.3">
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M14.7664 1.23357C15.0779 1.545 15.0779 2.04993 14.7664 2.36136L2.36136 14.7664C2.04993 15.0779 1.545 15.0779 1.23357 14.7664C0.922142 14.455 0.922142 13.9501 1.23357 13.6386L13.6386 1.23357C13.9501 0.922142 14.455 0.922142 14.7664 1.23357Z"
          fill="#333333"
        />
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M1.23357 1.23357C1.545 0.922142 2.04993 0.922142 2.36136 1.23357L14.7664 13.6386C15.0779 13.9501 15.0779 14.455 14.7664 14.7664C14.455 15.0779 13.9501 15.0779 13.6386 14.7664L1.23357 2.36136C0.922142 2.04993 0.922142 1.545 1.23357 1.23357Z"
          fill="#333333"
        />
      </g>
    </g>
  </svg>
</template>

<script setup>
const props = defineProps({
  isHovered: {
    type: Boolean,
    default: false,
  },
});
</script>
