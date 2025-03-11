import { computed } from "vue";
import { usePreferredDark, useMutationObserver } from "@vueuse/core";

const isPreferredDark = usePreferredDark();

export function useCommonTheme(componentProps) {

    return computed(() => {
        if (componentProps.theme !== 'inherit') {

        }
        return 'computed theme';
    });

}