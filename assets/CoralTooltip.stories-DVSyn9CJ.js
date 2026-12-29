import{s as k}from"./iframe-wpoJpddz.js";import{c as N,a as P,r as V}from"./component-C3X7vrUA.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-BtsLTxS4.js";k();const{expect:n,waitFor:f}=__STORYBOOK_MODULE_TEST__,U={id:"coral-tooltip",title:"Аккордеон и подсказки/Подсказка",component:"coral-tooltip",tags:["autodocs"],parameters:{docs:N}};function y(c,m,u={}){const t={text:m},o={text:"Текст подсказки"};c.forEach(([e],a)=>{t["title"+a]=e,o["title"+a]=c.length===1?"Текст кнопки":"Кнопка "+(a+1)});const r=P("coral-tooltip",t,o);return Object.assign(r.args,u),c.length>1&&(r.parameters.controls.exclude=["placement","Расположение подсказки","panel-label","Название панели для скринридера"]),{...r,render:(e,a)=>V(e,a,i=>{c.forEach(([x,p],w)=>{const s=w?i.cloneNode(!0):i,v=e["title"+w].trim()||x;s.querySelector("button").textContent=v,p&&(s.setAttribute("placement",p),s.setAttribute("panel-label",v));const S=s.querySelector("p");if(S.textContent=e.text,e["copy-value"]){const E=s.ownerDocument.createElement("strong");E.textContent=e["copy-value"],S.append(" ",E)}w&&i.parentNode.append(`
`,s)})})}}const l={name:"Подсказка",...y([["Условия предложения"]],"Стоимость зависит от даты вылета, категории номера и выбранного питания."),play:async({canvasElement:c,userEvent:m,args:u})=>{for(const t of c.querySelectorAll("coral-tooltip")){await t.updateComplete;const o=t.querySelector("button"),r=t.shadowRoot.querySelector('[role="dialog"]');o.focus(),await m.keyboard("{Enter}"),await f(()=>{n(r).toBeVisible(),n(o).toHaveAttribute("aria-expanded","true")}),await n(t.querySelector("p")).toHaveTextContent(u.text);const[e,a]=t.placement.split("-"),i=e==="top"||e==="bottom",x=r.dataset.side;if(await n(i?["top","bottom"]:["left","right"]).toContain(x),a){const p=i?a==="start"?"left":"right":a==="start"?"top":"bottom";await f(()=>n(Math.abs(r.getBoundingClientRect()[p]-o.getBoundingClientRect()[p])).toBeLessThan(2))}u["copy-value"]&&(await n(t.querySelector("strong").textContent).toBe(t.copyValue),await n(r.querySelector("button")).toHaveAccessibleName(t.copyLabel)),await m.keyboard("{Escape}"),await f(()=>n(o).toHaveAttribute("aria-expanded","false")),await n(o).toHaveFocus(),o.blur()}}},d={...l,name:"Расположение",...y([["Справа","right"],["Сверху","top"],["Снизу","bottom"],["Слева","left"]],"Трансфер до отеля входит в стоимость тура.")},g={...l,name:"Выравнивание",...y([["По началу","bottom-start"],["По концу","bottom-end"]],"Время вылета указано по местному времени аэропорта.")},b={...l,name:"Копирование промокода",...y([["Показать промокод"]],"Промокод для бронирования",{placement:"bottom","panel-label":"Промокод","copy-value":"SEA2026","copy-label":"Скопировать промокод"})},Y=["Example","Placement","Alignment","PromoCode"];var C,h,q;l.parameters={...l.parameters,docs:{...(C=l.parameters)==null?void 0:C.docs,source:{originalSource:`{
    name: 'Подсказка',
    ...tooltip([['Условия предложения']], 'Стоимость зависит от даты вылета, категории номера и выбранного питания.'),
    play: async ({ canvasElement, userEvent, args }) => {
        for (const item of canvasElement.querySelectorAll('coral-tooltip')) {
            await item.updateComplete;
            const trigger = item.querySelector('button');
            const panel = item.shadowRoot.querySelector('[role="dialog"]');
            trigger.focus();
            await userEvent.keyboard('{Enter}');
            await waitFor(() => {
                expect(panel).toBeVisible();
                expect(trigger).toHaveAttribute('aria-expanded', 'true');
            });
            await expect(item.querySelector('p')).toHaveTextContent(args.text);
            const [side, align] = item.placement.split('-');
            const vertical = side === 'top' || side === 'bottom';
            const actual = panel.dataset.side;
            await expect(vertical ? ['top', 'bottom'] : ['left', 'right']).toContain(actual);
            if (align) {
                const edge = vertical ? (align === 'start' ? 'left' : 'right') : (align === 'start' ? 'top' : 'bottom');
                await waitFor(() => expect(Math.abs(panel.getBoundingClientRect()[edge] - trigger.getBoundingClientRect()[edge])).toBeLessThan(2));
            }
            if (args['copy-value']) {
                await expect(item.querySelector('strong').textContent).toBe(item.copyValue);
                await expect(panel.querySelector('button')).toHaveAccessibleName(item.copyLabel);
            }
            await userEvent.keyboard('{Escape}');
            await waitFor(() => expect(trigger).toHaveAttribute('aria-expanded', 'false'));
            await expect(trigger).toHaveFocus();
            trigger.blur();
        }
    },
}`,...(q=(h=l.parameters)==null?void 0:h.docs)==null?void 0:q.source}}};var A,B,H;d.parameters={...d.parameters,docs:{...(A=d.parameters)==null?void 0:A.docs,source:{originalSource:`{
    ...Example,
    name: 'Расположение',
    ...tooltip([['Справа', 'right'], ['Сверху', 'top'], ['Снизу', 'bottom'], ['Слева', 'left']],
        'Трансфер до отеля входит в стоимость тура.'),
}`,...(H=(B=d.parameters)==null?void 0:B.docs)==null?void 0:H.source}}};var _,T,F;g.parameters={...g.parameters,docs:{...(_=g.parameters)==null?void 0:_.docs,source:{originalSource:`{
    ...Example,
    name: 'Выравнивание',
    ...tooltip([['По началу', 'bottom-start'], ['По концу', 'bottom-end']],
        'Время вылета указано по местному времени аэропорта.'),
}`,...(F=(T=g.parameters)==null?void 0:T.docs)==null?void 0:F.source}}};var R,O,L;b.parameters={...b.parameters,docs:{...(R=b.parameters)==null?void 0:R.docs,source:{originalSource:`{
    ...Example,
    name: 'Копирование промокода',
    ...tooltip([['Показать промокод']], 'Промокод для бронирования', {
        placement: 'bottom', 'panel-label': 'Промокод', 'copy-value': 'SEA2026', 'copy-label': 'Скопировать промокод',
    }),
}`,...(L=(O=b.parameters)==null?void 0:O.docs)==null?void 0:L.source}}};export{g as Alignment,l as Example,d as Placement,b as PromoCode,Y as __namedExportsOrder,U as default};
