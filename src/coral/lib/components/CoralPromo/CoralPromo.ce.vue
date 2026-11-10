<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useMutationObserver } from "@vueuse/core";
import { useSlottedContent } from "../../../../common/useful";
import CoralCopyButton from "../CoralCopyButton/CoralCopyButton.vue";
import offerDate from "./assets/offer-date.png";
import tripDate from "./assets/trip-date.png";
import destination from "./assets/destination.png";

const slotted = useSlottedContent();
const discountList = computed(() => slotted.value.discount?.find(element => element.matches("ul, ol")));
const discountRows = ref(1);

function updateDiscountRows() {
    const itemCount = discountList.value?.querySelectorAll(":scope > li").length ?? 0;
    discountRows.value = Math.max(1, Math.ceil(itemCount / 2));
}

watch(discountList, updateDiscountRows, { immediate: true });
useMutationObserver(discountList, updateDiscountRows, { childList: true });

const detailIcons = [offerDate, tripDate, destination];
const details = computed(() => detailIcons.flatMap((icon, index) => {
    const name = `detail-${index + 1}`;
    return slotted.value[`${name}-title`] || slotted.value[`${name}-text`] ? [{ name, icon }] : [];
}));

const copyStatus = ref("");

function getCode() {
    return slotted.value.code?.map(element => element.textContent).join("").trim() ?? "";
}
</script>

<template>
    <div class="promo coral-body">
        <div class="cards">
            <div class="offer">
                <div class="artwork" aria-hidden="true">
                    <slot name="artwork">
                        <span class="fire"></span>
                        <span class="coin coin-bottom"></span>
                        <span class="coin coin-left"></span>
                        <span class="coin coin-right"></span>
                    </slot>
                </div>
                <div class="offer-content">
                    <div class="headline coral-h4">
                        <slot name="headline"></slot>
                        <span v-if="slotted.code" class="code-group">
                            <span class="code"><slot name="code"></slot></span>
                            <CoralCopyButton :value="getCode" label="Скопировать промокод" @status="copyStatus = $event" />
                        </span>
                    </div>
                    <span class="copy-status" role="status">{{ copyStatus }}</span>
                    <slot v-if="slotted.lead" name="lead" class="lead coral-body-strong"></slot>
                    <slot v-if="discountList" name="discount" :style="{ '--discount-rows': discountRows }"></slot>
                </div>
            </div>

            <div v-if="details.length" class="details">
                <div v-for="{ name, icon } in details" :key="name" class="detail">
                    <div class="detail-icon" aria-hidden="true">
                        <slot :name="`${name}-icon`"><img :src="icon" alt="" :class="name"></slot>
                    </div>
                    <div class="detail-content">
                        <slot :name="`${name}-title`" class="coral-h5"></slot>
                        <slot :name="`${name}-text`"></slot>
                    </div>
                </div>
            </div>

            <div v-if="slotted.instructions" class="instructions"><slot name="instructions"></slot></div>
        </div>

        <slot v-if="slotted.note" name="note"></slot>
    </div>
</template>

<style lang="less" src="./CoralPromo.less"></style>
