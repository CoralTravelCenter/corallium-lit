import{s as A}from"./iframe-rfeS2Q5J.js";import{c as P,r as O,a as L,f as T,b as h,p as f,d as m}from"./component-B3vTlAIy.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-B-V1VCHm.js";A();const{expect:a}=__STORYBOOK_MODULE_TEST__,M={id:"coral-contact-list",title:"Контакты/Список контактов",component:"coral-contact-list",tags:["autodocs"],parameters:{docs:P}},k={heading:"Мы на связи",phone:f.phone,phoneDetails:f.details,email:h.email,emailDetails:h.details};function F(o,e){const t=o.querySelector('[slot="heading"]');e.heading?t.textContent=e.heading:t.remove();const[s,r,c,i]=o.querySelectorAll("coral-contact");m(s,{...f,phone:e.phone,details:e.phoneDetails}),m(r,{...h,email:e.email,details:e.emailDetails}),c&&m(c,{...f,phone:e.secondPhone,details:e.secondPhoneDetails}),i&&m(i,{...h,email:e.secondEmail,details:e.secondEmailDetails})}const n={name:"Список контактов",...L("coral-contact-list",k),render:(o,e)=>O(o,e,F),play:async({canvasElement:o,canvas:e,args:t})=>{const s=o.querySelector("coral-contact-list");await s.updateComplete;const r=s.querySelector('[slot="heading"]');t.heading?await a(r.textContent).toBe(t.heading):await a(r).toBeNull();const c=[t.phone,t.email,t.secondPhone,t.secondEmail].filter(d=>d!==void 0),i=s.querySelectorAll("coral-contact");await a(i).toHaveLength(c.length);for(const[d,_]of i.entries()){const l=c[d].trim(),g=_.querySelectorAll("a");if(await a(g).toHaveLength(l?2:0),!l)continue;await a(g[0].textContent).toBe(l);const b=d%2?"mailto:"+l:"tel:"+l.replace(/[^+\d]/g,"");for(const x of g)await a(x).toBeVisible(),await a(x).toHaveAttribute("href",b)}await a(e.getByText("Скопировать")).toBeVisible()}},v=L("coral-contact-list",{...k,secondPhone:"+7 (495) 258‑67‑08",secondPhoneDetails:"Горячая линия для туристов 24/7",secondEmail:"doc@example.org",secondEmailDetails:"Документы для поездки"}),p={...n,name:"Четыре службы",...v,parameters:{...v.parameters,exampleHtml:T(4)}},u={...n,name:"Без заголовка",args:{...n.args,heading:""}},R=["Example","FourServices","WithoutHeading"];var w,S,y;n.parameters={...n.parameters,docs:{...(w=n.parameters)==null?void 0:w.docs,source:{originalSource:`{
    name: 'Список контактов',
    ...controlsFor('coral-contact-list', fields),
    render: (args, context) => renderComponent(args, context, prepareList),
    play: async ({ canvasElement, canvas, args }) => {
        const list = canvasElement.querySelector('coral-contact-list');
        await list.updateComplete;
        const heading = list.querySelector('[slot="heading"]');
        if (args.heading) await expect(heading.textContent).toBe(args.heading);
        else await expect(heading).toBeNull();
        const values = [args.phone, args.email, args.secondPhone, args.secondEmail].filter(value => value !== undefined);
        const contacts = list.querySelectorAll('coral-contact');
        await expect(contacts).toHaveLength(values.length);
        for (const [index, contact] of contacts.entries()) {
            const value = values[index].trim();
            const links = contact.querySelectorAll('a');
            await expect(links).toHaveLength(value ? 2 : 0);
            if (!value) continue;
            await expect(links[0].textContent).toBe(value);
            const href = index % 2 ? 'mailto:' + value : 'tel:' + value.replace(/[^+\\d]/g, '');
            for (const link of links) {
                await expect(link).toBeVisible();
                await expect(link).toHaveAttribute('href', href);
            }
        }
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(y=(S=n.parameters)==null?void 0:S.docs)==null?void 0:y.source}}};var E,C,B;p.parameters={...p.parameters,docs:{...(E=p.parameters)==null?void 0:E.docs,source:{originalSource:`{
    ...Example,
    name: 'Четыре службы',
    ...four,
    parameters: { ...four.parameters, exampleHtml: contactList(4) },
}`,...(B=(C=p.parameters)==null?void 0:C.docs)==null?void 0:B.source}}};var q,D,H;u.parameters={...u.parameters,docs:{...(q=u.parameters)==null?void 0:q.docs,source:{originalSource:`{
    ...Example,
    name: 'Без заголовка',
    args: { ...Example.args, heading: '' },
}`,...(H=(D=u.parameters)==null?void 0:D.docs)==null?void 0:H.source}}};export{n as Example,p as FourServices,u as WithoutHeading,R as __namedExportsOrder,M as default};
