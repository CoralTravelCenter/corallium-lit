import{s as P}from"./iframe-Ck6sfS_9.js";import{r as O,a as A,k as T,t as F,i as u,j as h,g as d}from"./component-DjQpB4zL.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-KSa_Hn6_.js";P();const{expect:a}=__STORYBOOK_MODULE_TEST__,M={id:"coral-contact-list",title:"Контакты/Список контактов",component:"coral-contact-list",tags:["!dev"]},D={heading:"Мы на связи",phone:h.phone,phoneDetails:h.details,email:u.email,emailDetails:u.details};function V(o,e){const t=o.querySelector('[slot="heading"]');e.heading?t.textContent=e.heading:t.remove();const[g,s,c,l]=o.querySelectorAll("coral-contact");d(g,{...h,phone:e.phone,details:e.phoneDetails}),d(s,{...u,email:e.email,details:e.emailDetails}),c&&d(c,{...h,phone:e.secondPhone,details:e.secondPhoneDetails}),l&&d(l,{...u,email:e.secondEmail,details:e.secondEmailDetails})}const n={name:"Список контактов",...A("coral-contact-list",D),render:(o,e)=>O(o,e,V),play:async({canvasElement:o,canvas:e,args:t,globals:g})=>{t=F(t,g);const s=o.querySelector("coral-contact-list");await s.updateComplete;const c=s.querySelector('[slot="heading"]');t.heading?await a(c.textContent).toBe(t.heading):await a(c).toBeNull();const l=[t.phone,t.email,t.secondPhone,t.secondEmail].filter(r=>r!==void 0),x=s.querySelectorAll("coral-contact");await a(x).toHaveLength(l.length);for(const[r,_]of x.entries()){const i=l[r].trim(),f=_.querySelectorAll("a");if(await a(f).toHaveLength(i?2:0),!i)continue;await a(f[0].textContent).toBe(i);const b=r%2?"mailto:"+i:"tel:"+i.replace(/[^+\d]/g,"");for(const v of f)await a(v).toBeVisible(),await a(v).toHaveAttribute("href",b)}await a(e.getByText("Скопировать")).toBeVisible()}},y=A("coral-contact-list",{...D,secondPhone:"+7 (495) 258‑67‑08",secondPhoneDetails:"Горячая линия для туристов 24/7",secondEmail:"doc@example.org",secondEmailDetails:"Документы для поездки"}),p={tags:["!dev"],...n,name:"Четыре службы",...y,parameters:{...y.parameters,exampleHtml:T(4)}},m={tags:["!dev"],...n,name:"Без заголовка",args:{...n.args,heading:""}},R=["Example","FourServices","WithoutHeading"];var w,S,E;n.parameters={...n.parameters,docs:{...(w=n.parameters)==null?void 0:w.docs,source:{originalSource:`{
    name: 'Список контактов',
    ...controlsFor('coral-contact-list', fields),
    render: (args, context) => renderComponent(args, context, prepareList),
    play: async ({ canvasElement, canvas, args, globals }) => {
        args = typographyArgs(args, globals);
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
}`,...(E=(S=n.parameters)==null?void 0:S.docs)==null?void 0:E.source}}};var C,B,k;p.parameters={...p.parameters,docs:{...(C=p.parameters)==null?void 0:C.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Четыре службы',
    ...four,
    parameters: { ...four.parameters, exampleHtml: contactList(4) },
}`,...(k=(B=p.parameters)==null?void 0:B.docs)==null?void 0:k.source}}};var q,H,L;m.parameters={...m.parameters,docs:{...(q=m.parameters)==null?void 0:q.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Без заголовка',
    args: { ...Example.args, heading: '' },
}`,...(L=(H=m.parameters)==null?void 0:H.docs)==null?void 0:L.source}}};export{n as Example,p as FourServices,m as WithoutHeading,R as __namedExportsOrder,M as default};
