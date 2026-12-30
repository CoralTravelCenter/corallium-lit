import{s as k}from"./iframe-CaygT3N8.js";import{c as N,t as P,a as V,r as D}from"./component-NoeWx6B8.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-SjEbuVbh.js";k();const{expect:o,waitFor:w}=__STORYBOOK_MODULE_TEST__,Y={id:"coral-tooltip",title:"Аккордеон и подсказки/Подсказка",component:"coral-tooltip",tags:["autodocs"],parameters:{docs:N}};function v(c,m,s={}){const u={text:m},a={text:"Текст подсказки"};c.forEach(([t],n)=>{u["title"+n]=t,a["title"+n]=c.length===1?"Текст кнопки":"Кнопка "+(n+1)});const e=V("coral-tooltip",u,a);return Object.assign(e.args,s),e.argTypes["copy-label"].if={arg:"copy-value"},e.parameters.controls.exclude=["label",e.argTypes.label.name],c.length>1&&e.parameters.controls.exclude.push("placement",e.argTypes.placement.name,"panel-label",e.argTypes["panel-label"].name),{...e,render:(t,n)=>D(t,n,r=>{c.forEach(([d,g],i)=>{const p=i?r.cloneNode(!0):r,f=t["title"+i].trim()||d;p.querySelector("button").textContent=f,g&&(p.setAttribute("placement",g),p.setAttribute("panel-label",f));const S=p.querySelector("p");if(S.textContent=t.text,t["copy-value"]){const E=p.ownerDocument.createElement("strong");E.textContent=t["copy-value"],S.append(" ",E)}i&&r.parentNode.append(`
`,p)})})}}const l={name:"Подсказка",...v([["Условия предложения"]],"Стоимость зависит от даты вылета, категории номера и выбранного питания."),play:async({canvasElement:c,userEvent:m,args:s,globals:u})=>{s=P(s,u);for(const a of c.querySelectorAll("coral-tooltip")){await a.updateComplete;const e=a.querySelector("button"),t=a.shadowRoot.querySelector('[role="dialog"]');e.focus(),await m.keyboard("{Enter}"),await w(()=>{o(t).toBeVisible(),o(e).toHaveAttribute("aria-expanded","true")}),await o(a.querySelector("p")).toHaveTextContent(s.text.replaceAll(" "," "));const[n,r]=a.placement.split("-"),d=n==="top"||n==="bottom",g=t.dataset.side;if(await o(d?["top","bottom"]:["left","right"]).toContain(g),r){const i=d?r==="start"?"left":"right":r==="start"?"top":"bottom";await w(()=>o(Math.abs(t.getBoundingClientRect()[i]-e.getBoundingClientRect()[i])).toBeLessThan(2))}s["copy-value"]&&(await o(a.querySelector("strong").textContent).toBe(a.copyValue),await o(t.querySelector("button")).toHaveAccessibleName(a.copyLabel)),await m.keyboard("{Escape}"),await w(()=>o(e).toHaveAttribute("aria-expanded","false")),await o(e).toHaveFocus(),e.blur()}}},b={tags:["!dev"],...l,name:"Расположение",...v([["Справа","right"],["Сверху","top"],["Снизу","bottom"],["Слева","left"]],"Трансфер до отеля входит в стоимость тура.")},y={tags:["!dev"],...l,name:"Выравнивание",...v([["По началу","bottom-start"],["По концу","bottom-end"]],"Время вылета указано по местному времени аэропорта.")},x={...l,name:"Копирование промокода",...v([["Показать промокод"]],"Промокод для бронирования",{placement:"bottom","panel-label":"Промокод","copy-value":"SEA2026","copy-label":"Скопировать промокод"})},z=["Example","Placement","Alignment","PromoCode"];var h,C,A;l.parameters={...l.parameters,docs:{...(h=l.parameters)==null?void 0:h.docs,source:{originalSource:`{
    name: 'Подсказка',
    ...tooltip([['Условия предложения']], 'Стоимость зависит от даты вылета, категории номера и выбранного питания.'),
    play: async ({ canvasElement, userEvent, args, globals }) => {
        args = typographyArgs(args, globals);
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
            await expect(item.querySelector('p')).toHaveTextContent(args.text.replaceAll('\\u00a0', ' '));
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
}`,...(A=(C=l.parameters)==null?void 0:C.docs)==null?void 0:A.source}}};var q,T,B;b.parameters={...b.parameters,docs:{...(q=b.parameters)==null?void 0:q.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Расположение',
    ...tooltip([['Справа', 'right'], ['Сверху', 'top'], ['Снизу', 'bottom'], ['Слева', 'left']],
        'Трансфер до отеля входит в стоимость тура.'),
}`,...(B=(T=b.parameters)==null?void 0:T.docs)==null?void 0:B.source}}};var H,_,F;y.parameters={...y.parameters,docs:{...(H=y.parameters)==null?void 0:H.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Выравнивание',
    ...tooltip([['По началу', 'bottom-start'], ['По концу', 'bottom-end']],
        'Время вылета указано по местному времени аэропорта.'),
}`,...(F=(_=y.parameters)==null?void 0:_.docs)==null?void 0:F.source}}};var R,O,L;x.parameters={...x.parameters,docs:{...(R=x.parameters)==null?void 0:R.docs,source:{originalSource:`{
    ...Example,
    name: 'Копирование промокода',
    ...tooltip([['Показать промокод']], 'Промокод для бронирования', {
        placement: 'bottom', 'panel-label': 'Промокод', 'copy-value': 'SEA2026', 'copy-label': 'Скопировать промокод',
    }),
}`,...(L=(O=x.parameters)==null?void 0:O.docs)==null?void 0:L.source}}};export{y as Alignment,l as Example,b as Placement,x as PromoCode,z as __namedExportsOrder,Y as default};
