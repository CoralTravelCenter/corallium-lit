<script setup lang="ts">
import { useCommonTheme } from "../../../../common/useful.ts";
import { type Themed, themedDefaults } from "../../../../common/component-props.ts";

interface Props extends Themed {

}

const props = withDefaults(defineProps<Props>(), { ...themedDefaults })

useCommonTheme(props);

const contacts = [
    {
        icon: 'ui--info--solid',
        phone: '+7 (495) 502-12-06',
        details: 'Отдел по\u00a0работе с\u00a0частными клиентами, вопросы по\u00a0заказу',
        callLabel: 'Позвонить в отдел по работе с частными клиентами',
    },
    {
        icon: 'ui--headphone--solid',
        phone: '+7 (495) 258-67-08',
        details: 'Горячая линия для туристов 24/7, экстренные ситуации',
        callLabel: 'Позвонить на горячую линию для туристов',
    },
].map(contact => ({ ...contact, href: `tel:${contact.phone.replace(/[^+\d]/g, '')}` }));

</script>

<template>
    <coral-collection layout="1/1/2/2/2">
        <h2 slot="heading">Всегда на&nbsp;связи с&nbsp;вами</h2>
        <coral-contact v-for="contact in contacts" :key="contact.href">
            <coral-icon slot="icon" :icon="contact.icon"></coral-icon>
            <a slot="action-link" :href="contact.href">{{ contact.phone }}</a>
            <p slot="details">{{ contact.details }}</p>
            <coral-button slot="action-button">
                <a :href="contact.href" :aria-label="contact.callLabel">Позвонить</a>
            </coral-button>
        </coral-contact>
    </coral-collection>
</template>
