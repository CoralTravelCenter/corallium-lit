import{s as T}from"./iframe-Birru2XV.js";import{c as b,n as O,p as q,h as d}from"./component-Hj-AvF3C.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-CT7Jq1Mm.js";T();const{expect:t,waitFor:u}=__STORYBOOK_MODULE_TEST__,D={id:"coral-page-nav",title:"Навигация/Навигация по странице",component:"coral-page-nav",tags:["autodocs"],parameters:{docs:b}},E=[["Номера","Для двоих подойдёт стандарт с балконом. Для семьи есть двухкомнатные номера с отдельной гостиной.","rooms"],["Питание","Завтрак подают на террасе с 7 до 11 утра. На ужин можно заказать блюда на гриле.","dining"],d[1],["Развлечения","Днём у бассейна проходят занятия по аквааэробике, а вечером в амфитеатре выступают музыканты.","activities"]];function g(r){return O("coral-page-nav",r,q(r))}const o={name:"Навигация по странице",...g(d),play:async({canvas:r,userEvent:C})=>{const e=await r.findAllByRole("link"),i=e[0].closest("coral-page-nav"),l=i.ownerDocument,n=l.defaultView,S=n.location.href,p=e.map(a=>l.getElementById(a.hash.slice(1)));for(const[a,R]of p.entries())await t(R.querySelector("h2").textContent).toBe(e[a].textContent);try{await u(()=>t(l.documentElement.style.scrollPaddingTop).not.toBe("")),await C.click(e.at(-1)),await u(()=>{t(e.at(-1)).toHaveAttribute("aria-current","location"),t(n.getComputedStyle(i).position).toBe("fixed"),t(e.at(-1).getBoundingClientRect().right).toBeLessThanOrEqual(i.getBoundingClientRect().right+1);const a=p.at(-1).querySelector("h2").getBoundingClientRect();t(a.top).toBeGreaterThanOrEqual(i.getBoundingClientRect().bottom),t(a.bottom).toBeLessThanOrEqual(n.innerHeight)}),p[0].scrollIntoView({behavior:"instant"}),await u(()=>{t(e[0]).toHaveAttribute("aria-current","location"),t(e[0].getBoundingClientRect().left).toBeGreaterThanOrEqual(i.getBoundingClientRect().left-1)}),await t(e.at(-1)).not.toHaveAttribute("aria-current")}finally{n.history.replaceState(n.history.state,"",S),n.scrollTo({top:0,behavior:"instant"})}}},s={tags:["!dev"],...o,name:"Страница отеля",...g(E)},c={...o,name:"Много разделов",...g([d[0],...E,["Детский клуб","Для детей от четырёх лет проводят квесты и творческие занятия.","kids"],["Спорт и фитнес","Гостям доступны теннисные корты и тренажёрный зал с видом на море.","sports"],["Спа-центр","Запишитесь на массаж на стойке спа-центра у крытого бассейна.","spa"],["Как добраться","Дорога от аэропорта на групповом трансфере занимает около часа.","transfer"],["Условия проживания","Заселение с 14 часов, выезд до полудня. Багаж можно оставить на стойке регистрации.","check-in"],["Контакты отеля","Стойка регистрации в главном корпусе работает круглосуточно.","contacts"]])},F=["Example","Hotel","Many"];var m,h,v;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
    name: 'Навигация по странице',
    ...navigation(hotelSections),
    play: async ({ canvas, userEvent }) => {
        const links = await canvas.findAllByRole('link');
        const nav = links[0].closest('coral-page-nav');
        const doc = nav.ownerDocument;
        const view = doc.defaultView;
        const url = view.location.href;
        const sections = links.map(link => doc.getElementById(link.hash.slice(1)));
        for (const [index, section] of sections.entries()) {
            await expect(section.querySelector('h2').textContent).toBe(links[index].textContent);
        }
        try {
            await waitFor(() => expect(doc.documentElement.style.scrollPaddingTop).not.toBe(''));
            await userEvent.click(links.at(-1));
            await waitFor(() => {
                expect(links.at(-1)).toHaveAttribute('aria-current', 'location');
                expect(view.getComputedStyle(nav).position).toBe('fixed');
                expect(links.at(-1).getBoundingClientRect().right).toBeLessThanOrEqual(nav.getBoundingClientRect().right + 1);
                const heading = sections.at(-1).querySelector('h2').getBoundingClientRect();
                expect(heading.top).toBeGreaterThanOrEqual(nav.getBoundingClientRect().bottom);
                expect(heading.bottom).toBeLessThanOrEqual(view.innerHeight);
            });
            sections[0].scrollIntoView({ behavior: 'instant' });
            await waitFor(() => {
                expect(links[0]).toHaveAttribute('aria-current', 'location');
                expect(links[0].getBoundingClientRect().left).toBeGreaterThanOrEqual(nav.getBoundingClientRect().left - 1);
            });
            await expect(links.at(-1)).not.toHaveAttribute('aria-current');
        } finally {
            view.history.replaceState(view.history.state, '', url);
            view.scrollTo({ top: 0, behavior: 'instant' });
        }
    },
}`,...(v=(h=o.parameters)==null?void 0:h.docs)==null?void 0:v.source}}};var w,B,y;s.parameters={...s.parameters,docs:{...(w=s.parameters)==null?void 0:w.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Страница отеля',
    ...navigation(hotel),
}`,...(y=(B=s.parameters)==null?void 0:B.docs)==null?void 0:y.source}}};var x,f,k;c.parameters={...c.parameters,docs:{...(x=c.parameters)==null?void 0:x.docs,source:{originalSource:`{
    ...Example,
    name: 'Много разделов',
    ...navigation([
        hotelSections[0],
        ...hotel,
        ['Детский клуб', 'Для детей от четырёх лет проводят квесты и творческие занятия.', 'kids'],
        ['Спорт и фитнес', 'Гостям доступны теннисные корты и тренажёрный зал с видом на море.', 'sports'],
        ['Спа-центр', 'Запишитесь на массаж на стойке спа-центра у крытого бассейна.', 'spa'],
        ['Как добраться', 'Дорога от аэропорта на групповом трансфере занимает около часа.', 'transfer'],
        ['Условия проживания', 'Заселение с 14 часов, выезд до полудня. Багаж можно оставить на стойке регистрации.', 'check-in'],
        ['Контакты отеля', 'Стойка регистрации в главном корпусе работает круглосуточно.', 'contacts'],
    ]),
}`,...(k=(f=c.parameters)==null?void 0:f.docs)==null?void 0:k.source}}};export{o as Example,s as Hotel,c as Many,F as __namedExportsOrder,D as default};
