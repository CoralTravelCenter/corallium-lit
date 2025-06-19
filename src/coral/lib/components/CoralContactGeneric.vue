<script setup lang="ts">
import { useCommonTheme } from "../../../common/useful.ts";
import { type Themed, themedDefaults } from "../../../common/component-props.ts";

interface Props extends Themed {

}

const props = withDefaults(defineProps<Props>(), { ...themedDefaults })

const theme = useCommonTheme(props);

</script>

<template>
    <coral-collection layout="1/1/2/2/2">
        <h2 slot="heading">Всегда на&nbsp;связи с&nbsp;вами</h2>
        <coral-contact>
            <coral-icon slot="icon" icon="ui--info--solid"></coral-icon>
            <a slot="action-link" href="tel:+74955021206">+7 (495) 502-12-06</a>
            <p slot="details">Отдел по&nbsp;работе с&nbsp;частными клиентами, вопросы по&nbsp;заказу</p>
            <coral-button slot="action-button">
                <a href="tel:+74955021206">Позвонить</a>
            </coral-button>
        </coral-contact>
        <coral-contact>
            <coral-icon slot="icon" icon="ui--headphone--solid"></coral-icon>
            <a slot="action-link" href="tel:+74952586708">+7 (495) 258-67-08</a>
            <p slot="details">Горячая линия для туристов 24/7, экстренные ситуации</p>
            <coral-button slot="action-button">
                <a href="tel:+74952586708">Позвонить</a>
            </coral-button>
        </coral-contact>
    </coral-collection>
</template>

<style lang="less">

</style>