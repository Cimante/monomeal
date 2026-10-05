import { reactive, onMounted, onBeforeUnmount, computed, readonly } from 'vue';

export default function useMobile() {
  const mobileParams = reactive({
    angle: -1,
    type: '',
    pointerCoarse: false,
    width: -1,
    height: -1
  });

  const isMobile = computed(() => {
    return (
      ((mobileParams.type === 'portrait' && mobileParams.angle === 0) ||
        (mobileParams.type === 'landscape' && mobileParams.angle > 0)) &&
      mobileParams.pointerCoarse &&
      (mobileParams.width < 768 || mobileParams.height < 768)
    );
  });

  const isMobileObs = new ResizeObserver(() => {
    mobileParams.angle = window.screen.orientation.angle;
    mobileParams.type = window.screen.orientation.type.split('-')[0];
    mobileParams.pointerCoarse = window.matchMedia('(pointer:coarse)').matches;
    mobileParams.width = window.innerWidth;
    mobileParams.height = window.innerHeight;
  });

  onMounted(() => {
    isMobileObs.observe(document.body);
  });

  onBeforeUnmount(() => {
    isMobileObs.disconnect();
  });

  return readonly(isMobile);
}
