// Старые идентификаторы UI сохраняют двойные дефисы.
const uiIconIds = [
    'ui--add--regular', 'ui--add--solid', 'ui--add--thin',
    'ui--addcalendar--regular', 'ui--addcalendar--solid', 'ui--addcalendar--thin',
    'ui--addcalendar1--regular', 'ui--addcalendar1--solid', 'ui--addcalendar1--thin',
    'ui--addcontact--regular', 'ui--addcontact--solid', 'ui--addcontact--thin',
    'ui--addcontact1--regular', 'ui--addcontact1--solid', 'ui--addcontact1--thin',
    'ui--adddocument--regular', 'ui--adddocument--solid', 'ui--adddocument--thin',
    'ui--adddocument1--regular', 'ui--adddocument1--solid', 'ui--adddocument1--thin',
    'ui--addfolder--regular', 'ui--addfolder--solid', 'ui--addfolder--thin',
    'ui--addfolder1--regular', 'ui--addfolder1--solid', 'ui--addfolder1--thin',
    'ui--addressbook--regular', 'ui--addressbook--solid', 'ui--addressbook--thin',
    'ui--addressbook1--regular', 'ui--addressbook1--solid', 'ui--addressbook1--thin',
    'ui--arrowdownleft--regular', 'ui--arrowdownleft--solid', 'ui--arrowdownleft--thin',
    'ui--arrowdownright--regular', 'ui--arrowdownright--solid', 'ui--arrowdownright--thin',
    'ui--arrowupleft--regular', 'ui--arrowupleft--solid', 'ui--arrowupleft--thin',
    'ui--arrowupright--regular', 'ui--arrowupright--solid', 'ui--arrowupright--thin',
    'ui--autoflash--regular', 'ui--autoflash--solid', 'ui--autoflash--thin',
    'ui--back--regular', 'ui--back--solid', 'ui--back--thin',
    'ui--backward--regular', 'ui--backward--solid', 'ui--backward--thin',
    'ui--backward1--regular', 'ui--backward1--solid', 'ui--backward1--thin',
    'ui--banned--regular', 'ui--banned--solid', 'ui--banned--thin',
    'ui--battery--regular', 'ui--battery--solid', 'ui--battery--thin',
    'ui--battery1--regular', 'ui--battery1--solid', 'ui--battery1--thin',
    'ui--batterycharging--regular', 'ui--batterycharging--solid', 'ui--batterycharging--thin',
    'ui--bluetooth--regular', 'ui--bluetooth--solid', 'ui--bluetooth--thin',
    'ui--bookmark--regular', 'ui--bookmark--solid', 'ui--bookmark--thin',
    'ui--briefcase--regular', 'ui--briefcase--solid', 'ui--briefcase--thin',
    'ui--building--regular', 'ui--building--solid', 'ui--building--thin',
    'ui--building1--regular', 'ui--building1--solid', 'ui--building1--thin',
    'ui--calendar--regular', 'ui--calendar--solid', 'ui--calendar--thin',
    'ui--camera--regular', 'ui--camera--solid', 'ui--camera--thin',
    'ui--cameraoff--regular', 'ui--cameraoff--solid', 'ui--cameraoff--thin',
    'ui--candyboxmenu--regular', 'ui--candyboxmenu--solid', 'ui--candyboxmenu--thin',
    'ui--cart--regular', 'ui--cart--solid', 'ui--cart--thin',
    'ui--cart1--regular', 'ui--cart1--solid', 'ui--cart1--thin',
    'ui--chat--regular', 'ui--chat--solid', 'ui--chat--thin',
    'ui--chat1--regular', 'ui--chat1--solid', 'ui--chat1--thin',
    'ui--check--regular', 'ui--check--solid', 'ui--check--thin',
    'ui--check1--regular', 'ui--check1--solid', 'ui--check1--thin',
    'ui--checkcalendar--regular', 'ui--checkcalendar--solid', 'ui--checkcalendar--thin',
    'ui--checkcalendar1--regular', 'ui--checkcalendar1--solid', 'ui--checkcalendar1--thin',
    'ui--checklist--regular', 'ui--checklist--solid', 'ui--checklist--thin',
    'ui--checklist1--regular', 'ui--checklist1--solid', 'ui--checklist1--thin',
    'ui--chevronclose--regular', 'ui--chevrondown--regular', 'ui--chevrondown--solid',
    'ui--chevrondown--thin', 'ui--chevrondownright--regular', 'ui--chevronleft--regular',
    'ui--chevronleft--solid', 'ui--chevronleft--thin', 'ui--chevronright--regular',
    'ui--chevronright--solid', 'ui--chevronright--thin', 'ui--chevronup--regular',
    'ui--chevronup--solid', 'ui--chevronup--thin', 'ui--controller--regular',
    'ui--controller--solid', 'ui--controller--thin', 'ui--controller1--regular',
    'ui--controller1--solid', 'ui--controller1--thin', 'ui--copy--regular',
    'ui--copy--solid', 'ui--copy--thin', 'ui--creditcard--regular',
    'ui--creditcard--thin', 'ui--cross--regular', 'ui--cross--solid',
    'ui--cross--thin', 'ui--cut--regular', 'ui--cut--solid',
    'ui--cut--thin', 'ui--darkmode--regular', 'ui--darkmode--solid',
    'ui--darkmode--thin', 'ui--deafen--regular', 'ui--deafen--solid',
    'ui--deafen--thin', 'ui--delete--solid', 'ui--delete1--solid',
    'ui--deletecalendar--regular', 'ui--deletecalendar--solid', 'ui--deletecalendar--thin',
    'ui--deletecalendar1--regular', 'ui--deletecalendar1--solid', 'ui--deletecalendar1--thin',
    'ui--deletedocument--regular', 'ui--deletedocument--solid', 'ui--deletedocument--thin',
    'ui--deletedocument1--regular', 'ui--deletedocument1--solid', 'ui--deletedocument1--thin',
    'ui--deletefolder--regular', 'ui--deletefolder--solid', 'ui--deletefolder--thin',
    'ui--deletefolder1--regular', 'ui--deletefolder1--solid', 'ui--deletefolder1--thin',
    'ui--desktop--regular', 'ui--desktop--solid', 'ui--desktop--thin',
    'ui--desktop1--regular', 'ui--desktop1--solid', 'ui--desktop1--thin',
    'ui--document--regular', 'ui--document--solid', 'ui--document--thin',
    'ui--document1--regular', 'ui--document1--solid', 'ui--document1--thin',
    'ui--donate--regular', 'ui--donate--solid', 'ui--donate--thin',
    'ui--donate1--regular', 'ui--donate1--solid', 'ui--donate1--thin',
    'ui--downarrow--regular', 'ui--downarrow--solid', 'ui--downarrow--thin',
    'ui--download--regular', 'ui--download--solid', 'ui--download--thin',
    'ui--download1--regular', 'ui--download1--solid', 'ui--download1--thin',
    'ui--downloaddocument--regular', 'ui--downloaddocument--solid', 'ui--downloaddocument--thin',
    'ui--downloaddocument1--regular', 'ui--downloaddocument1--solid', 'ui--downloaddocument1--thin',
    'ui--downloadfolder--regular', 'ui--downloadfolder--solid', 'ui--downloadfolder--thin',
    'ui--downloadfolder1--regular', 'ui--downloadfolder1--solid', 'ui--downloadfolder1--thin',
    'ui--edit--regular', 'ui--edit--solid', 'ui--edit--thin',
    'ui--edit1--regular', 'ui--edit1--solid', 'ui--edit1--thin',
    'ui--editcalendar--regular', 'ui--editcalendar--solid', 'ui--editcalendar--thin',
    'ui--editcalendar1--regular', 'ui--editcalendar1--solid', 'ui--editcalendar1--thin',
    'ui--editdocument--regular', 'ui--editdocument--solid', 'ui--editdocument--thin',
    'ui--editdocument1--regular', 'ui--editdocument1--solid', 'ui--editdocument1--thin',
    'ui--editfolder--regular', 'ui--editfolder--solid', 'ui--editfolder--thin',
    'ui--editfolder1--regular', 'ui--editfolder1--solid', 'ui--editfolder1--thin',
    'ui--equalmenu--regular', 'ui--ereceipt--regular', 'ui--ereceipt--solid',
    'ui--ereceipt1--regular', 'ui--ereceipt1--solid', 'ui--ereceipt1--thin',
    'ui--errorsign--regular', 'ui--errorsign--solid', 'ui--errorsign--thin',
    'ui--eye--regular', 'ui--eye--solid', 'ui--eye--thin',
    'ui--eye1--regular', 'ui--eye1--solid', 'ui--eye1--thin',
    'ui--favorite--regular', 'ui--favorite--solid', 'ui--favorite--thin',
    'ui--favorite1--regular', 'ui--favorite1--solid', 'ui--favorite1--thin',
    'ui--fileattachment--regular', 'ui--fileattachment--solid', 'ui--fileattachment--thin',
    'ui--fileattachment1--regular', 'ui--fileattachment1--solid', 'ui--fileattachment1--thin',
    'ui--filter--regular', 'ui--filter--solid', 'ui--filter--thin',
    'ui--flash--regular', 'ui--flash--solid', 'ui--flash--thin',
    'ui--flashoff--regular', 'ui--flashoff--solid', 'ui--flashoff--thin',
    'ui--floppydisk--regular', 'ui--floppydisk--solid', 'ui--floppydisk--thin',
    'ui--floppydisk1--regular', 'ui--floppydisk1--solid', 'ui--floppydisk1--thin',
    'ui--folder--regular', 'ui--folder--solid', 'ui--folder--thin',
    'ui--forward--regular', 'ui--forward--solid', 'ui--forward--thin',
    'ui--forward1--regular', 'ui--forward1--solid', 'ui--forward1--thin',
    'ui--fullscreen--regular', 'ui--fullscreen--solid', 'ui--fullscreen--thin',
    'ui--fullscreen1--regular', 'ui--fullscreen1--solid', 'ui--fullscreen1--thin',
    'ui--grid--regular', 'ui--grid--solid', 'ui--grid--thin',
    'ui--grid1--regular', 'ui--grid1--solid', 'ui--grid1--thin',
    'ui--halfbattery--regular', 'ui--halfbattery--solid', 'ui--halfbattery--thin',
    'ui--hamburgermenu--regular', 'ui--hamburgermenu--solid', 'ui--hamburgermenu--thin',
    'ui--headphone--regular', 'ui--headphone--solid', 'ui--headphone--thin',
    'ui--help--regular', 'ui--help--solid', 'ui--help--thin',
    'ui--help1--regular', 'ui--help1--solid', 'ui--help1--thin',
    'ui--hide--regular', 'ui--hide--solid', 'ui--hide--thin',
    'ui--hide1--regular', 'ui--hide1--solid', 'ui--hide1--thin',
    'ui--history--regular', 'ui--history--solid', 'ui--history--thin',
    'ui--home--regular', 'ui--home--solid', 'ui--home--thin',
    'ui--home1--regular', 'ui--home1--solid', 'ui--home1--thin',
    'ui--info--regular', 'ui--info--solid', 'ui--info--thin',
    'ui--info1--regular', 'ui--info1--solid', 'ui--info1--thin',
    'ui--kebabmenu--regular', 'ui--kebabmenu--solid', 'ui--kebabmenu--thin',
    'ui--leftarrow--regular', 'ui--leftarrow--solid', 'ui--leftarrow--thin',
    'ui--list--regular', 'ui--list--solid', 'ui--list--thin',
    'ui--list1--regular', 'ui--list1--solid', 'ui--list1--thin',
    'ui--location--regular', 'ui--location--solid', 'ui--location--thin',
    'ui--location1--regular', 'ui--location1--solid', 'ui--location1--thin',
    'ui--lock--regular', 'ui--lock--solid', 'ui--lock--thin',
    'ui--lock1--regular', 'ui--lock1--solid', 'ui--lock1--thin',
    'ui--lock2--regular', 'ui--lock2--solid', 'ui--lock2--thin',
    'ui--login--regular', 'ui--login--solid', 'ui--login--thin',
    'ui--login1--regular', 'ui--login1--solid', 'ui--login1--thin',
    'ui--logout--regular', 'ui--logout--solid', 'ui--logout--thin',
    'ui--logout1--regular', 'ui--logout1--solid', 'ui--logout1--thin',
    'ui--lowbattery--regular', 'ui--lowbattery--solid', 'ui--lowbattery--thin',
    'ui--map--regular', 'ui--map--solid', 'ui--map--thin',
    'ui--map1--regular', 'ui--map1--solid', 'ui--map1--thin',
    'ui--memorycard--regular', 'ui--memorycard--solid', 'ui--memorycard--thin',
    'ui--message--regular', 'ui--message--solid', 'ui--message--thin',
    'ui--microphone--regular', 'ui--microphone--solid', 'ui--microphone--thin',
    'ui--microphone1--regular', 'ui--microphone1--solid', 'ui--microphone1--thin',
    'ui--microphoneoff--regular', 'ui--microphoneoff--solid', 'ui--microphoneoff--thin',
    'ui--microphoneoff1--regular', 'ui--microphoneoff1--solid', 'ui--microphoneoff1--thin',
    'ui--minimized--regular', 'ui--minimized--solid', 'ui--minimized--thin',
    'ui--minimized1--regular', 'ui--minimized1--solid', 'ui--minimized1--thin',
    'ui--minus--regular', 'ui--minus--solid', 'ui--minus--thin',
    'ui--mobile--regular', 'ui--mobile--solid', 'ui--mobile--thin',
    'ui--mobile1--regular', 'ui--mobile1--solid', 'ui--mobile1--thin',
    'ui--more--regular', 'ui--more--solid', 'ui--more--thin',
    'ui--music--regular', 'ui--music--solid', 'ui--music--thin',
    'ui--music1--regular', 'ui--music1--solid', 'ui--music1--thin',
    'ui--musicoff--regular', 'ui--musicoff--solid', 'ui--musicoff--thin',
    'ui--musicoff1--regular', 'ui--musicoff1--solid', 'ui--musicoff1--thin',
    'ui--mute--regular', 'ui--mute--solid', 'ui--mute--thin',
    'ui--mute1--regular', 'ui--mute1--solid', 'ui--mute1--thin',
    'ui--navigate--regular', 'ui--navigate--solid', 'ui--navigate--thin',
    'ui--next--regular', 'ui--next--solid', 'ui--next--thin',
    'ui--next1--regular', 'ui--next1--solid', 'ui--next1--thin',
    'ui--nomemorycard--regular', 'ui--nomemorycard--solid', 'ui--nomemorycard--thin',
    'ui--nomemorycard1--regular', 'ui--nomemorycard1--solid', 'ui--nomemorycard1--thin',
    'ui--nosignal--regular', 'ui--nosignal--solid', 'ui--nosignal--thin',
    'ui--nosimcard--regular', 'ui--nosimcard--solid', 'ui--nosimcard--thin',
    'ui--nosimcard1--regular', 'ui--nosimcard1--solid', 'ui--nosimcard1--thin',
    'ui--note--regular', 'ui--note--solid', 'ui--note--thin',
    'ui--note1--regular', 'ui--note1--solid', 'ui--note1--thin',
    'ui--notification--regular', 'ui--notification--solid', 'ui--notification--thin',
    'ui--notification1--regular', 'ui--notification1--solid', 'ui--notification1--thin',
    'ui--nowifi--regular', 'ui--nowifi--solid', 'ui--nowifi--thin',
    'ui--paste--regular', 'ui--paste--solid', 'ui--paste--thin',
    'ui--pause--regular', 'ui--pause--solid', 'ui--pause--thin',
    'ui--payment--regular', 'ui--payment--solid', 'ui--payment--thin',
    'ui--payment1--solid', 'ui--phone--regular', 'ui--phone--solid',
    'ui--phone--thin', 'ui--picture--regular', 'ui--picture--solid',
    'ui--picture--thin', 'ui--play--regular', 'ui--play--solid',
    'ui--play--thin', 'ui--playpause--regular', 'ui--playpause--solid',
    'ui--playpause--thin', 'ui--plus--regular', 'ui--plus--solid',
    'ui--plus--thin', 'ui--previous--regular', 'ui--previous--solid',
    'ui--previous--thin', 'ui--profile--regular', 'ui--profile--solid',
    'ui--profile--thin', 'ui--receipt--thin', 'ui--refresh--regular',
    'ui--refresh--solid', 'ui--refresh--thin', 'ui--remove--regular',
    'ui--remove--solid', 'ui--remove--thin', 'ui--rightarrow--regular',
    'ui--rightarrow--solid', 'ui--rightarrow--thin', 'ui--search--regular',
    'ui--search--solid', 'ui--search--thin', 'ui--search1--regular',
    'ui--search1--solid', 'ui--search1--thin', 'ui--seawaves--regular',
    'ui--send--regular', 'ui--send--solid', 'ui--send--thin',
    'ui--setting--regular', 'ui--setting--solid', 'ui--setting--thin',
    'ui--setting1--regular', 'ui--setting1--solid', 'ui--setting1--thin',
    'ui--setting2--regular', 'ui--setting2--solid', 'ui--setting2--thin',
    'ui--share--regular', 'ui--share--solid', 'ui--share--thin',
    'ui--share1--regular', 'ui--share1--solid', 'ui--share1--thin',
    'ui--shield--regular', 'ui--shield--solid', 'ui--shield--thin',
    'ui--shoppingbag--regular', 'ui--shoppingbag--solid', 'ui--shoppingbag--thin',
    'ui--shoppingbag1--regular', 'ui--shoppingbag1--solid', 'ui--shoppingbag1--thin',
    'ui--signal--regular', 'ui--signal--solid', 'ui--signal--thin',
    'ui--simcard--regular', 'ui--simcard--solid', 'ui--simcard--thin',
    'ui--smartwatch--regular', 'ui--smartwatch--solid', 'ui--smartwatch--thin',
    'ui--sortascending--regular', 'ui--sortascending--solid', 'ui--sortascending--thin',
    'ui--sortdescending--regular', 'ui--sortdescending--solid', 'ui--sortdescending--thin',
    'ui--statistic--regular', 'ui--statistic--solid', 'ui--statistic--thin',
    'ui--statistic1--regular', 'ui--statistic1--solid', 'ui--statistic1--thin',
    'ui--stop--regular', 'ui--stop--solid', 'ui--stop--thin',
    'ui--stopwatch--regular', 'ui--stopwatch--solid', 'ui--stopwatch--thin',
    'ui--sunlight--regular', 'ui--tethering--regular', 'ui--tethering--solid',
    'ui--tethering--thin', 'ui--tethering1--regular', 'ui--tethering1--solid',
    'ui--tethering1--thin', 'ui--text--regular', 'ui--text--solid',
    'ui--text--thin', 'ui--tick--regular', 'ui--tick--solid',
    'ui--tick--thin', 'ui--time--regular', 'ui--time--solid',
    'ui--time--thin', 'ui--timecalendar--regular', 'ui--timecalendar--solid',
    'ui--timecalendar--thin', 'ui--timecalendar1--regular', 'ui--timecalendar1--solid',
    'ui--timecalendar1--thin', 'ui--trash--regular', 'ui--trash--thin',
    'ui--trash1--regular', 'ui--trash1--thin', 'ui--unlock--regular',
    'ui--unlock--solid', 'ui--unlock--thin', 'ui--unlock1--regular',
    'ui--unlock1--solid', 'ui--unlock1--thin', 'ui--unlock2--regular',
    'ui--unlock2--solid', 'ui--unlock2--thin', 'ui--uparrow--regular',
    'ui--uparrow--solid', 'ui--uparrow--thin', 'ui--upload--regular',
    'ui--upload--solid', 'ui--upload--thin', 'ui--upload1--regular',
    'ui--upload1--solid', 'ui--upload1--thin', 'ui--uploaddocument--regular',
    'ui--uploaddocument--solid', 'ui--uploaddocument--thin', 'ui--uploaddocument1--regular',
    'ui--uploaddocument1--solid', 'ui--uploaddocument1--thin', 'ui--uploadfolder--regular',
    'ui--uploadfolder--solid', 'ui--uploadfolder--thin', 'ui--uploadfolder1--regular',
    'ui--uploadfolder1--solid', 'ui--uploadfolder1--thin', 'ui--user--regular',
    'ui--user--solid', 'ui--user--thin', 'ui--usercheck--regular',
    'ui--usercheck--solid', 'ui--usercheck--thin', 'ui--userminus--regular',
    'ui--userminus--solid', 'ui--userminus--thin', 'ui--userplus--regular',
    'ui--userplus--solid', 'ui--userplus--thin', 'ui--usertimes--regular',
    'ui--usertimes--solid', 'ui--usertimes--thin', 'ui--video--regular',
    'ui--video--solid', 'ui--video--thin', 'ui--videooff--regular',
    'ui--videooff--solid', 'ui--videooff--thin', 'ui--volumedown--regular',
    'ui--volumedown--solid', 'ui--volumedown--thin', 'ui--volumedown1--regular',
    'ui--volumedown1--solid', 'ui--volumedown1--thin', 'ui--volumeup--regular',
    'ui--volumeup--solid', 'ui--volumeup--thin', 'ui--volumeup1--regular',
    'ui--volumeup1--solid', 'ui--volumeup1--thin', 'ui--warning--regular',
    'ui--warning--solid', 'ui--warning--thin', 'ui--watch--regular',
    'ui--watch--solid', 'ui--watch--thin', 'ui--web--regular',
    'ui--web--solid', 'ui--web--thin', 'ui--wifi--regular',
    'ui--wifi--solid', 'ui--wifi--thin', 'ui--zoomin--regular',
    'ui--zoomin--solid', 'ui--zoomin--thin', 'ui--zoomout--regular',
    'ui--zoomout--solid', 'ui--zoomout--thin',
];

// Один рисунок может иметь только часть начертаний. Имена соответствуют SVG на CDN.
function variants(group: string, names: string, styles = 'regular solid thin') {
    const suffixes = styles.split(' ');
    return names.split(/\s+/).flatMap(name => suffixes.map(style => `${group}-${name}-${style}`));
}

export const validIconIds = [
    ...uiIconIds,
    ...variants('accounting', `abacus accounting archive atm bank bargraphanalytic bill blockchain calculator calendar call cash
        cheque clipboard coffee creditcard desk donation emailopen excel idcard justicescale linegraph
        location locker money moneybag notebook office paperclipfile payment photocopier piechartanalytic
        printer revenue rubberstamp savebox savemoney search stationery suit suitcase system target tax
        taxcheck tea umbrella usb wallet`),
    ...variants('advertisement', `adautomation adautomation1 adblocker adblocker1 adcost addocument adspam adspam1 adstand adstand1
        adsubmission announcement applicationads applicationads1 articleads audience audienceclick
        audiencestatistic bagads ballonads bannerads bannerframe bannerstand billboardads billboardads1 blog
        bowflagads bowflags boxads boxads1 boxcarads brandlift brochureads busads clickads clickads1
        clickstatistic clickthroughrate cloudads cloudads1 conversationads conversationads1 costperclick
        costperimpression exhibitionboard flagads flyerads foldingmarquees hotairballonads jumbotronads
        keyword laptopads laptopads1 lightboxads lightboxads1 mailads mailads1 marketplace megaphone
        megaphone1 mobileads mugads mugads1 newspaperads noticeboard onlineads onlineads1 onlinereview pcads
        plasticbagads popoutstand popup postbanner postbanner1 poster posterads presentationads price product
        promostand promotion radioads returningvisitor roadbannerads rollupads roofropads salesfunnel
        shirtads shirtads1 shoppingbagads tabletstand targetaudience televisionads televisionads1 testing
        trainads videoads videoads1 websiteads websiteads1`),
    ...variants('agriculture', `agricultural agricultural1 agricultural2 agriculture agriculture1 agriculture2 agriculturelocation
        agriculturelocation1 agriculturelocation2 agronomy antipest barn barrel beehive bucket bucket1
        budstage carrot compost compostbag composting corn cornseed cornseedbag egg farm farmer fence
        fertilizer fertilizerbag fertilizing flower flower1 flower2 gardenshear germination glove greenhouse
        greenhouse1 growth growth1 haybale hayfork hoe hoe1 honeycomb honeydipper hose insecticide
        insecticide1 lawnmower leaf milk milk1 milkcan pest pickaxe plant plantinpot radish rain rake
        redradish ricegrain ripening rubberboot rubberboot1 scarecrow scythe seed seedbag seeddispersal
        shovel silo silo1 smallshovel smartfarm smartfarm1 smartfarm2 sprinkleririgation sprinkleririgation1
        sprout sproutspot sunlight tomato tomatoseedbag tracktor tracktor1 tree vegetative warehouse watering
        wateringcan wateringcan1 watertower wheat wheatseed wheatseedbag wheatseedbag1 wheelbarrow`),
    ...variants('arrows', `aligncenterhorizontal arrowcompresshorizontal arrowdownleft arrowdownleft1 arrowdownleft2
        arrowdownleft3 arrowdownleft4 arrowdownleft5 arrowdownleft6 arrowdownright arrowdownright1
        arrowdownright2 arrowdownright3 arrowdownright4 arrowdownright5 arrowdownright6 arrowgrowth
        arrowresizediagonal arrowshorizontal arrowshorizontal1 arrowsleftdown arrowsleftup arrowsrightdown
        arrowsrightup arrowsshrinkhorizontal arrowsshrinkvertical arrowupleft arrowupleft1 arrowupleft2
        arrowupleft3 arrowupleft4 arrowupleft5 arrowupleft6 arrowupright arrowupright1 arrowupright2
        arrowupright3 arrowupright4 arrowupright5 arrowupright6 chartdown code compress compressleft
        compresspoint cornerdownleft cornerdownright cornerleftdown cornerleftup cornerrightdown
        cornerrightup cornerupleft cornerupright doubledownarrow doubleleftarrow doublerightarrow
        doubleuparrow downarrow downarrow1 downarrow10 downarrow11 downarrow2 downarrow3 downarrow4
        downarrow5 downarrow7 downarrow8 downarrow9 download download1 enter exchange exchange1 exchange2
        exit expand expandfromcorner export fastforward growth import leftarrow leftarrow1 leftarrow10
        leftarrow11 leftarrow2 leftarrow3 leftarrow4 leftarrow5 leftarrow7 leftarrow8 leftarrow9 loop loop1
        loop2 loop3 loop4 loop5 loop6 maximize maximize1 merge minimize minimize1 redo redo1 repeat repeat1
        reply rewind rightarrow rightarrow1 rightarrow10 rightarrow11 rightarrow2 rightarrow3 rightarrow4
        rightarrow5 rightarrow7 rightarrow8 rightarrow9 scroll scrollin send share shuffle shuffle1 slide1
        sort split tripleleftarrow triplerightarrow undo undo1 uparrow uparrow1 uparrow10 uparrow11 uparrow2
        uparrow3 uparrow4 uparrow5 uparrow7 uparrow8 uparrow9 upload upload1 zoomin zoomin1 zoomout zoomout1`),
    ...variants('autumn', `acorn acorn1 acornfall apple applecandy applecandy1 autumnseason axe backpack basket basket1 beanie
        beanie1 bee bee1 beehive beehive1 bench berry boot boot1 broom broom1 corn cornucopia cornucopia1
        drytree drytree1 fall fallingleaf fox halloweenpumpkin haybale haystack haystack1 hazelnut hazelnut1
        heartleaf heartleaf1 hedgehog honey honey1 hotdrink jam jam1 jamjar jar kite kite1 ladybug leaf
        mapleleaf mapleleaf1 maplesyrup maplesyrup1 mill mill1 mushroom mushroom1 oakleaf pie pie1 pilgrimhat
        pitchfork pitchfork1 pitchfork2 pumpkin pumpkin1 quilt quilt1 rain rain1 rake rake1 roastedturkey
        scraft scraft1 soup squirrel sweetpotato teapot thunder thunder1 tracktor tracktor1 tree tree1 tree2
        trees treeswing treetrunk warmtemperature warmtemperature1 wheat wind windmill windmill1 windy
        withered withered1`),
    ...variants('building', `apartment apartment1 atomium badshahi bank bigglamourous bigoffice bigskyscraper bigskyscraper1
        brandenburg burjalarab burjalarab1 castle cathedral clocktower closedbarn closedbarn1 closedgarage
        colosseum condominium countryhouse duplexhouse duplexhouse1 expensivehouse familyhouse familyhouse1
        firestation flatplant goldengatebridge hospital hospital1 houseandgarage indiagate industrialplant
        industrialplant1 industrialzone industrialzone1 lighthouse lighthouse1 loft loftbuilding mayanpyramid
        mecca moai mosque mosque1 museum museum1 nabawimosque nuclearplantchimneys nuclearplantchimneys1
        officestore palace petronastwintower petronastwintower1 policestation policestation1 qutabminar
        santuaryoftruth skyscraper skyscraper1 supermarket supermarket1 synagogue tajmahal temple
        theaterfacade torii tower tvtower tvtower1 washingtonmonument watertower watertower1 windmill`),
    ...variants('building', `castle1`, 'regular solid'),
    ...variants('building', `castle_2`, 'thin'),
    ...variants('business', `accountingbook accountingbook1 barchart barchart1 blockchain briefcase briefcase1 budget businesscard
        businesscard1 businessreport businessreport1 calculator cheque cheque1 clipboard clipboard1
        communication communication1 connection connection1 contract contract1 creditcard creditcard1
        dataanalysis dataanalysis1 deadline deadline1 document document1 donutchart donutchart1 folder
        folder1 funding goal goal1 growth growth1 idea idea1 invoice invoice1 linechart linechart1 loss loss1
        market market1 marketing money money1 moneybag office office1 onlinemeeting onlinemeeting1
        onlinepayment onlinepayment1 oportunity oportunity1 piechart piechart1 planning portfolio portfolio1
        posterminal posterminal1 presentation presentation1 profit profit1 receipt receipt1 recruitment
        regression research research1 schedule schedule1 stockmarket stockmarket1 strategy strategy1 target
        target1 tax tax1 team team1 useremployee useremployee1 wallet wallet1 workinghours workinghours1`),
    ...variants('business', `achievement achievement1 connection1_2`, 'regular thin'),
    ...variants('business', `archievement archievement1 connection2`, 'solid'),
    ...variants('camping', `antibugspray axe bbqgrill beanie binocular boat boot camera camp campfire campfirepermitted
        campfirezone campground campground1 campingarea campingbackpack campingbackpack1 campingchair
        campingzone campplace campsite cannedfood cannedfood1 canteen carabiner caravan caravan1 caravan2
        chair compass daycamp deer directionalsign energybar firstaid fish fishing fishingarea fishingrod
        fishingzone flashlight flashlight1 gasstove gasstove1 gps guitar gun icebox icebox1 kayak knife lamp
        lantern leaf lighter lighter1 log lost map map1 marsmellow match matches matches1 mountain mug
        nightcamp nocampfire nocamping nofishing pawn picnictable pocketknife radio rope route sausage shovel
        signpost sleepingbag sleepingbag1 spoonfork suitcase teapot tent tent1 tent2 tent3 tentstake
        tentstake1 thermos thermos1 toasting trees trees1 walkietalkie waterbottle whistle windrose woodlogs`),
    ...variants('chat', `chat chat1 chat2 chat3 chat4 chat5 chat6 chatbubble chatbubbleuser chatbubbleuser1 chatbubbleuser2
        chatbubbleuser3 chatbubbleuser4 chatbubbleuser5 chatbubbleuser6 chatbubbleuser7 chatbubbleuser8
        chatbubbleuser9 chatopen chats chats1 chats2 chats3 chats4 chatsend chatunsend comment comment1
        comment2 comment3 comment4 commentblock commentblock1 commentblock2 commentblock3 commentblock4
        commentcross commentcross1 commentcross2 commentcross3 commentcross4 commentdownload commentheart
        commentheart1 commentheart2 commentheart3 commentheart4 commentline commentline1 commentline2
        commentline3 commentline4 commentline5 commentline6 commentline7 commentline8 commentline9
        commentlock commentlock1 commentlock2 commentlock3 commentlock4 commentlock5 commentminus
        commentminus1 commentminus2 commentminus3 commentminus4 commentplus1 commentplus2 commentplus3
        commentplus4 comments comments1 comments2 commentstar commentstar1 commentstar2 commentstar3
        commentstar4 commentupload commentverify commentverify1 commentverify2 commentverify3 commentverify4
        edittext help help1 help2 info info1 info2 info3 info4 info5 info6 write write1`),
    ...variants('chat', `commentplus`, 'regular thin'),
    ...variants('chat', `commentplus4_2`, 'solid'),
    ...variants('cloudcomputing', `bracketscurly bracketscurly1 browser bug channel channel1 cloud cloudblock cloudbook cloudcheck
        cloudcomputing clouddata clouddatabasetree clouddownload cloudexclamation cloudheart cloudinfo
        cloudlock cloudminus cloudnetwork cloudplus cloudquestion cloudredo cloudserver cloudshare
        cloudshield cloudslash cloudtimes cloudundo cloudunlock cloudwifi codebranch codebranch1 columns
        database database1 database2 database3 datasharing datasharing1 datasharing2 grid grid1 server
        server1 serverconnect serverconnect1 servernetwork servernetwork1 webgrid webgrid1 websection
        websection1 windowgrid windowmaximize windowsection`),
    ...variants('cloudcomputing', `columnsea`, 'regular'),
    ...variants('coding', `activitydiagram androidapp androiddeveloper api applicationbug applicationdeveloper applicationerror
        applicationlayout applicationplugin applicationsuccess applicationwarning aspnet aspnetfile binary
        bug bugfix bugfix1 bugsearch cfile cfml cfmlfile cgi cgifile clanguange cleancode cloudcoding
        codeeditor codingfolder compile cplusplus cplusplusfile csharp csharpfile css cssfile cssthree
        cssthree1 dataflowdiagram debugging desktopapp desktopappdeveloper domainnamesystem
        entityrelationshipdiagram erdiagram flowchartdiagram ganttchartdiagram gofile golanguange html
        htmlfile htmlfive ifelse iosapp iosdeveloper javascript javascript1 javascript2 lua luafile mobileapp
        mobileapplayout mobilebug mysqldatabase objectivec objectivecfile php phpfile program python
        pythonfile pythontext pythontextfile rfile rlanguange rubyfile rubylanguange sequencediagram sql
        sqlfile swiftfile swiftlanguange usecasediagram userexperience userinterface webaddress webpage
        websitebug websitedeveloper websitelayout websiteplugin workflow workflow1 xhtml xhtmlfile xml
        xmlfile`),
    ...variants('coding', `javascripfile javascripsix typescrip typescripfile`, 'thin'),
    ...variants('coding', `javascriptfile javascriptsix typescript typescriptfile`, 'regular solid'),
    ...variants('college', `art atom backpack blackboard book bookcase bookopen books briefcase brochures calculator calendar
        certificate class college college1 college2 conversation cost creativity deskchair desklamp diploma
        documentorganizer easel elearning examresult examresult1 flag globe idcard laptop lockers meal medal
        microscope mortarboard notebook placeholder podium scholarship sign sport sport1 student students
        teacher trophy tshirt website`),
    ...variants('content', `alignhorizontalcenter alignverticalcenter blankpage bold bottomalignment bottomcenteralign
        bottomleftalign bottomrightalign breakpage bulletlist changecase coverpage decreasefont
        decreaseindent distributehorizontalspacing distributeverticalspacing enlarge expand footer header
        increasefont increaseindent italic layout layout1 left leftalignment linespacing middlecenteralign
        middleleftalign middlerightalign oriention pagenumber paragraph right rightalignment sort squarelist
        table teks textbox textcenteralignment textjustifyalignment textleftalignment textrightalignment
        topalignment topcenteralign topleftalign toprightalign underline`),
    ...variants('datetime', `alarm calendar calendar1 calendar2 calendar3 calendar4 calendar5 calendar6 calendar7 calendar8
        calendarblock calendarcheck calendarcross calendaredit calendarheart calendarplus calendartime
        calendarwarning clockeight clockeleven clockfive clockfour clockhalfpasteight clockhalfpasteleven
        clockhalfpastfive clockhalfpastfour clockhalfpastnine clockhalfpastone clockhalfpastseven
        clockhalfpastsix clockhalfpastten clockhalfpastthree clockhalfpasttwelve clockhalfpasttwo clocknine
        clockone clockseven clocksix clockten clockthree clocktwelve clocktwo history hourglass stopwatch
        time watch watch1`),
    ...variants('datetime', `calendar10rightsmall`, 'regular'),
    ...variants('designgraphic', `3dcube addanchorpoint adjust alignbottom alignhorizontalcenter alignleft alignright aligntop
        alignverticalcenter artboardtool artboardtool1 benzier beveljoin blurtool brightness brushtool
        buckettool clarity colorpallete colorsampler contrass copy crop cut deleteanchorpoint
        directselectiontool duplicate edit erasertool excludeselection exposure eyedropper fliphorizontal
        flipvertical folder freeformpen grid groupselectiontool healingtool height heightwidth highlight
        horizontalperspective horizontalspacing image intersectselection lassotool layer layermask layers
        magicwandtool meshtool mirror miterjoin mixerbrushtool movetool nonepoint opacity padding paste
        patchtool penciltool pentablet pentool perspectivetool polygonallassotool positiontool reflecttool
        resize rgbcolor rotate roundjoin roundpoint ruler scale selectiontool shadow sharpentool slicetool
        splinetool squarepoint stamptool strokecenter strokeinside strokeoutside substractselection text
        textvertical thickness transformtool unionselection vector verticalperspective verticalspacing
        vignette warmth width zoomin zoomout zoomtool`),
    ...variants('device', `barcodereader barcodereader1 bluraydisc camera cd console controller controller1 cpu curvemonitor
        digitizer digitizer1 digitizer2 digitizer3 digitizer4 digitizer5 disc dvd dvdrom dvdrom1 earphone
        earphone1 externalharddisk externalharddisk1 externalssd externalssd1 fingerscanner flashmemory
        flashmemory1 floppydisk floppydisk1 graphiccard handycam harddisk harddisk1 headphone keyboard kinect
        kinect1 laptop memorycard memorycard1 microphone microphone1 mobileandmonitor mobileandnotebook
        mobileandtablet mobilephone mobilephone1 mobilephone2 mobilephones monitor monitor1 monitor2 mouse
        musicplayer notebook personaldigitalassistant phonerotation plotter portableconsole powerbank
        powerbank1 printer projector projector1 randomaccessmemory randomaccessmemory1 randomaccessmemory2
        randomaccessmemory3 router scanner securitycamera smartwatch smartwatchandmobile smartwatchandmonitor
        smartwatchandnotebook smartwatchandtablet soundcard speaker ssd ssd1 stylus stylus1 tablet telephone
        touchpad touchpad1 trackball trackball1 usbbluetooth usbmodem vcd videocamera vinyl virtualreality
        walkietalkie webcam webcam1 webcam2`),
    ...variants('education', `abacus abacus1 alarm atom atom1 award award1 backpack backpack1 bellschool bellschool1 book book1
        bookopen bookopen1 briefcase calculator cell cell1 certificate desk desk1 deskchair desklamp
        diarybook diarybook1 dna dna1 documentorganizer drawingcompass drawingcompass1 easel easel1
        examresult examresult1 field field1 flask flask1 flute gamestructure gamestructure1 globe
        graduationcap highlighter highlighter1 idcard idcard1 laptop medal medal1 meetingboard notebook
        notebook1 notebooks notes notes1 paperplane pen pen1 pencil pencil1 pencilcase pencilcase1 podium
        podium1 presentation presentationcheck presentationedit presentationlineart presentationminus
        presentationplay presentationplus presentationtimes robot robot1 ruler school solarsystem sperm
        sperms telescope telescope1 test timetable timetable1 trophy trophy1 whistle whiteboard`),
    ...variants('education', `briefcase1 telescope2`, 'regular solid'),
    ...variants('education', `briefcase_2 telescope_2`, 'thin'),
    ...variants('email', `adding archive archive1 at attach backup bookmark calendar changeuser changeuser1 chat connection
        contact contact1 conversation conversation1 delete doublecheck download draft draft1 draft2 edit
        edit1 edit2 email email1 email2 email3 emails emoticon encrypted envelope error error1 favorite
        favorite1 file file1 folder forward forward1 globalcommunication globalcommunication1 important
        important1 inbox inbox1 inbox2 link lock login logout mailbox mailbox1 move officesupplies openemail
        option outbox paperplane paperplane1 pending personal phonebook picture postal postbox print read
        receivedemail receivedemail1 reply reply1 search search1 secure send sendemail share share1 share2
        singlecheck smartphone spam spam1 success tag trash unlocked unread upload user user1 users video
        video1 voicemail webmail write`),
    ...variants('emoticon', `angel angry angry1 annoyed annoyed1 annoyedsweat baby coldsweat confused confusedsweat cry crying
        dead devil dissapointed dizzymeh emoji eyesclosedkiss eyesclosedstuckouttounge eyesopenedkiss
        eyesopensweatgrin flatfacesweat flatfacesweat1 flushed frown grin grin1 grinsweat grintonguewink
        grintonguewink1 hushed imp joyful laughing loudcrying medicalmask meh meh1 mehcloseeye nerd ninja
        openmouthfrown overwhelmedsweat pensive persevering sad sadcry saddizzy sadsquint scaredsweat
        scaredsweat1 sick sick1 silence silencesquint silent sleeping smile smilebeam smilecloseeye
        smiledizzy smilesquintwink smilesquintwink1 smilesweat smilewink smilewink1 smilingeyeskiss
        smilingeyesstuckouttounge smilingwithsunglass smirking squint stuckouttounge surprise tired tricky
        unamused weary winkkiss winkstuckouttounge wither withoutmouth`),
    ...variants('emoticon', `unamused1`, 'regular thin'),
    ...variants('emoticon', `unamused_2`, 'solid'),
    ...variants('farming', `antipest axe baler barn barrel basket basket1 bee bee1 birdhouse bucket carrot carrot1 chainsaw
        cheese compost compostbag corn cornseed cornseedbag cow egg eggs farm farmer faucet fence fence1
        fertilizerbag fertilizing gardenshear garlic glove grass greenhouse harvester haystack haystack1 hen
        hoe hoe1 honey honeycomb horse horseshoe hose insecticide insecticide1 lawnmower milk milk1 milkcan
        mill mill1 onion pest pickupcar plow pumpkin pumpkin1 pumpkin2 radish radish1 rake redradish
        redradish1 ricegrain rooster rubberboot rubberboot1 sack scarecrow seedbag sheep shovel silo
        smartfarm smartfarm1 smartfarm2 sprinkleririgation sprinkleririgation1 tomato tomatoseedbag tracktor
        tracktor1 trowel vane vane1 wateringcan wateringcan1 watertower well well1 wheat wheat1 wheatseed
        wheatseedbag wheatseedbag1 windvane windvane1`),
    ...variants('file', `3dfile 3dfile1 addfile addfile1 avifile avifile1 bookmarkfile bookmarkfile1 businessreport checkfile
        checkfile1 checklistfile checklistfile1 clipboardfile clipboardfile1 cloudfile cloudfile1
        compressedfile compressedfile1 cssfile dataanalysisfile ddlfile deletefile deletefile1 discfile
        discfile1 documentfile documentfile1 downloadfile downloadfile1 editfile editfile1 epsfile eyefile
        eyefile1 file file1 fileerror fileerror1 files filetransfer financefile financefile1 floppyfile
        floppyfile1 giffile healthfile healthfile1 htmlfile jpgfile jpgfile1 linkfile listfile listfile1
        lockfile lockfile1 mp3file mp3file1 musicfile paperclipfile phpfile piechartfile piechartfile1
        pinfile portofoliofile portofoliofile1 presentationfile presentationfile1 profilefile profilefile1
        rawfile rawfile1 reportfile researchfile searchfile searchfile1 sharefile sharefile1 spreadsheetfile
        spreadsheetfile1 starfile starfile1 statisticfile statisticfile1 svgfile swffile taxfile textfile
        textfile1 tifffile timefile timefile1 uploadfile uploadfile1 videofile videofile1 wavfile wavfile1
        webfile webfile1`),
    ...variants('folder', `addfolder addfolder1 backwardfolder backwardfolder1 backwardfolder2 bookmarkfolder bookmarkfolder1
        bookmarkfolder2 checkfolder checkfolder1 cloudfolder cloudfolder1 compressedfolder compressedfolder1
        cssfolder databasefolder databasefolder1 deletefolder deletefolder1 discfolder discfolder1
        documentfolder documentfolder1 downloadfolder downloadfolder1 editfolder editfolder1 errorfolder
        errorfolder1 eyefolder eyefolder1 favoritefolder favoritefolder1 filterfolder filterfolder1 folder
        folder1 folderinfo folderinfo1 folders folders1 forwardfolder forwardfolder1 forwardfolder2
        gamefolder gamefolder1 hidefolder htmlfolder imagefolder imagefolder1 keyfolder linkfolder lockfolder
        lockfolder1 medicfolder medicfolder1 musicfolder musicfolder1 musicfolder2 nextfolder nextfolder1
        openfolder paperclipfolder phpfolder previousfolder previousfolder1 previousfolder2 refreshfolder
        removefolder removefolder1 restrictfolder restrictfolder1 searchfolder searchfolder1 settingfolder
        sharedfolder sharefolder sharefolder1 sharefolder2 shieldfolder shieldfolder1 starfolder starfolder1
        statisticfolder statisticfolder1 subfolder subfolder1 timefolder timefolder1 transferfolder
        transferfolder1 unlockfolder unlockfolder1 uploadfolder uploadfolder1 userfolder videofolder
        videofolder1 warningfolder warningfolder1 webfolder webfolder1`),
    ...variants('foodfruit', `apple apple1 apricot apricot1 avocado avocado1 banana barbequestick biscuit biscuit1 blueberry
        boiledegg bread bread1 breadwithjam burger cheese cherry chickenleg chocolate coffee cola cookie
        croissant cupcake cupcake1 daifuku dango doughnut doughnut1 dragonfruit dragonfruit1 durian egg
        eggroll frenchfries friedegg guava guava1 honey honey1 hotdog icecream juice juice1 juice2 kebab kiwi
        lemon maggo mangosteen mangosteen1 meat meat1 meat2 melon melon1 melon2 milk milk1 mineralwater
        mineralwater1 nigiri noodle onigiri orange orange1 papaya passionfruit peach pear pear1 pineapple
        plum plum1 pomegranate pomegranate1 popsicle popsicle1 rambutan rambutan1 ribs ricebowl roseapple
        satay sausage sausage1 simit slicepizza softdrink squid strawberry sushi taco tea tea1 toast
        turkeymeat watermelon watermelon1`),
    ...variants('furniture', `armchair armchair1 armoire armoire1 armoire2 barstool barstool1 bassinet bassinet1 beachchair
        beachchair1 beanbagchair beanbagchair1 bed bed1 bedtable bedtable1 bench bench1 bentwoodrocker
        bentwoodrocker1 bookcase bookcase1 bookshelf bookshelf1 breakfront buffet buffet1 bunkbed bunkbed1`),
    ...variants('game', `adventuregame arcadegame arcadejoystick arcadejoystick1 attackup baseballgame battleroyalegame
        bilyard bingogame bishoppiece boardgame bullet carromboard carsimulator chess chessboard chest
        clovercard coin coin1 collectiblecardgame console360 console64 consolebox consolefive consolefour
        consolenes consoleone consoleone1 consolethree consoletwo consolewii consolex criticalattack
        crosshair crosshair1 crystal defenseup diamond dice domino drawfourcard drawtwocard duelgame
        educationalgame emptypixelheart energybar energyup fightinggame flightsimulator fortunewheel
        frenchplayingcard gamecube gamingheadset gamingmouse gamingmouse1 gamingmouse2 gem gem1 gem2 gemstone
        goldbars halfpixelheart halfshield handheldconsolegame handheldelectronicgame hangman healthbar
        healthregeneration healthup heartcard hopscotch horrorgame ingamechat jokercard joystick joystick1
        joystick2 joystick3 key kinectsensor kinectsensor1 kingpiece knightpiece levelup lives lives1 mahjong
        mobagame multiplayer nescatridge nescatridge1 nescatridge2 noshield numbercard oneplayer
        openworldgame pawnpiece pikescard pixelheart platformgame potion potion1 potionbottle potionbottle1
        programminggame puzzle pvp quizgame qweenpiece racingcar racinggame racingmotorcycle reversecard
        rhythmgame roguelikegame roleplayinggame roleplayinggame1 rookpiece scrabble shield shogi shootergame
        singleplayer skipcard speedattack speedattackup speedup sportgame stars stealthgame stealthgame1
        steeringwheel strategygame survivalgame sword tictactoe tilecard towerdefense trainsimulator
        twoplayer twoplayer1 unocard virtualreality vrjoystick vrjoystick1 weiqi wildcard wordgame xpotion`),
    ...variants('immigration', `accommodation airport bank banned bodyscanner briefcase bus canceledbusticket cctv checking company
        consultant cruiseship currencyexchange datacorrect datawrong directionsign embassy family
        foodanddrink graph healthcare helicopterfront interview law location luggagescan money money1
        noweapon passport passport1 passportcontrol plane police route rubberstamp scan schedule shield
        suitcase ticket train translation truck verifiedflightticket visa wallet website worldwide`),
    ...variants('indoorplant', `aloevera aloevera1 aloevera2 aloevera3 amaryllis amaryllis1 anthurium anthuriumflower bamboo bamboo1
        bonsai bonsai1 burrostail burrostail1 cactus cactus1 cactus2 cactus3 cactus4 calalilly calalilly1
        calalillyflower castironplant croton crotonleaf englishivy englishivy1 englishivy2 englishivyleaf
        fern fern1 gerbera gerbera1 gerberaflower guzmania jadeplant kalanchoe lithops lithops1 orchid
        orchid1 oxalis pilea redaglaonema redaglaonemaleaf rubberplant rubberplantleaf sansevieria
        sansevieria1 succulent`),
    ...variants('infographic', `analytics arrow barchart barchart1 bargraph configuration diagram diagram1 diagram2 diagram3
        direction distribution distribution1 distribution2 flowchart flowchart1 graph graphic group growth
        growth1 honeycomb increase infographic infographic1 infographic2 infographicelement
        infographicelement1 infographicelement2 infographicelement3 jigsaw layers linechart linegraph
        organization organization1 pentagon piechart piechart1 piechart2 piechart3 piechart4 piechart5
        piechart6 pyramid pyramid1 timeline timeline1 timeline2 timeline3`),
    ...variants('kitchen', `bakespatula blackbowl blender bowl bowl1 breadknife campingstove choppingboard choppingboard1
        chopstick classicfridge coffeecup coffeecup1 coffeegrinder coffeegrinder1 coffeegrinder2
        coffeemachine coffeemachine1 cookbook cookbook1 cookingpot cookingpot1 corkscrew cup cutlery cutlery1
        dishrack electricstove filletingknife flatbowl foodtray fork frenchfridge frenchpress fridge fridge1
        fryingpan gascylinder gascylinder1 grater griddle grillpan juicer kitchenscale kitchentimer
        kitchentimer1 kitchentimer2 kitchentimer3 knife ladle ladle1 martiniglass measuringcup measuringcup1
        measuringspoon meatknife microwave microwave1 mitt mitt1 mixer mixer1 mixer2 mixingbowl mokapot
        pairingknife peelingknife peelingknife1 peppershaker pizzacutter plate recipe ricecooker rollingpin
        salmonknife saltshaker santokuknife scoop scoop1 sidebysidefridge sink spatula spoon squezzer stove
        stove1 strainer strainer1 strainer2 teapot teapot1 teapot2 teapot3 toaster toaster1 tray utensilknife
        waterglass waterheaterkettle whisk`),
    ...variants('library', `actionbook adventurebook animalbook architecturebook archive artbook astrologybook astronomybook
        audiobook audiobook1 biographybook book book1 bookcase bookcase1 bookchapter bookdivider books
        bookshelf bookshelf1 bookvolumes businessbook businessliteraturebook childrenbook classicbook
        codingbook comicbook cookingbook craftbook crimebook detectivebook dictionarybook dramabook
        economicbook educationbook encyclopediabook exchangebook fantasybook fictionbook fitnessbook foodbook
        gardenbook gardenbook1 glasses globe graphicnovelbook healthbook historicalfictionbook historybook
        historybook1 historybook2 horrorbook housebook humorbook importanttopics infoholder journalbook
        lawbook learningbook learningbook1 library libraryladder locker magazine manualbook markedbook
        markedbook1 mathbook mathbook1 membercard musicbook mute mysterybook newspaper nofood nonfictionbook
        notalking novelbook philosophybook philosophybook1 phonebook picturebook plantbook plantbook1
        poetrybook popupbook psychologybook repairbook repairbook1 romancebook sciencebook sciencefictionbook
        sportbook survivalbook table tablelamp tearedbook thrillerbook travelbook westernbook`),
    ...variants('locationandmap', `compass compass1 forwarddirections leftdirections locationarrow locationarrow1 locationpin
        locationpin1 locationpin2 locationpoint locationpoint1 locationpoint2 map map1 map2 map3 map4
        mapmaker mapmaker1 mapmaker2 mapmarkercheck mapmarkercross mapmarkeredit mapmarkerfavorite
        mapmarkerinfo mapmarkerminus mapmarkerplus mapmarkerquestion mapmarkershield mapmarkerwifi mappin
        mappin1 navigator parking parking1 parking2 parking3 pin rightdirections route route1 signdirection
        signleft signright`),
    ...variants('medical', `abnegativeblood abpositiveblood ambulance amnesia anegativeblood antiseptic anxiety apositiveblood
        asthmaspray asthmaspray1 automatedexternaldefibrillator aware babyscale bandage bandage1 bandaid
        bipolar blood bloodbag bloodpressuremonitor bloodsugartest bloodsugartest1 bloodtransfusion
        bnegativeblood bone bonesaw bowelenema bpositiveblood brain braininjury brokebone cancerribbon
        cannula caplet capsule capsules cardiopulmonary caries celciusthermometer chronicfatigue clothmask
        crutch deaf deaf1 defibrillator dementia dentalbraces dentaldrill dentalexcavator dentalnippers
        dentisttool depression depression1 diagnosis digitalscale disability dizzy dna dna1 doctor dropper
        dropperbottle ear earache elbowcrutch electrocardiogrammonitor electrocardiogrammonitor1
        emergencycall empathy endoscope endoscopecamera endoscopecamera1 enema eye eye1 eyedrops eyedrops1
        eyetestchart facemask farenheitthermometer fibermask firstaidkit fitnessband fitnessband1 flask
        flask1 forgetfulness gelcap gelcaps healthbook healthcare healthcare1 healthfile healthfile1
        healthinsurance heart heartattack heartcare heartcare1 heartcare2 herbal herbalbowl herbalbowl1
        herbalcaplet herbalcapsule herbalgelcap hightemperature hospital hospital1 injectionbottle
        injectionbottle1 injectionbottles innerconflict innerdialogue iv ivbag kidney kidney1 lips liver
        lowtemperature lungs medicalalert medicalhistory medicalhistory1 medicalrecord medicalsupport
        medicalsupport1 medicalsyrup medicalsyrup1 medicfolder medicfolder1 medicine medicinebottle
        medicinetablet mentaldisturbance mentalhealth microscope mouthmirror n95mask needle
        neurologicalreflexhammer obsession oldsyringe oldsyringe1 onegativeblood operatingscissors
        ophthalmoscope opositiveblood otoscope oxygenmask oxygenmask1 oxygentank pills plaque printedmask
        redcross redcrossshield redcrossshield1 respiratormask scale scalpel schizophrenia scissors spine
        spongemask stethoscope stomach stomachache stress stretcher surgicalprobe surgicalscissors
        surgicalscissors1 surgicalscissors2 swabscotton swabscotton1 syringe syringebottle teeth testtube
        testtubes thermometer thermometergun throatspray toothache tweezer ultrasound ultrasoundmonitor
        ultrasoundmonitor1 unconscious vaccine veins virus visionimpairment vitamin wearfacemask wheelchair`),
    ...variants('medical', `hospital2`, 'regular'),
    ...variants('medical', `hospital_2`, 'solid thin'),
    ...variants('medical', `neurologicalreflexhammer1`, 'regular solid'),
    ...variants('medical', `neurologicalreflexhammer_2`, 'thin'),
    ...variants('multimedia', `airplay autoflash backward boombox camera camerachange cameraplus clapperboard compactdisc
        equalcircle film flash flower forward hdcircle headphone headphone1 image imageblock imagebroken
        imagecheck imagedownload imageedit imagelock imageminus imageplus imageredo images imagesearch
        imageshare imageshield imagetime imageundo imageupload microphone mountain music musicturnslash
        musicturnslash1 nocamera noflash noheadphone nomicrophone novideo pause pausecircle play playcircle
        recordaudio rssinterface scenery selfie shutter skipforward skipforward1 sliderhorizontal
        slidervertical stepbackward stepbackward1 stepbackwardcircle stepbackwardcircle1 stepforward
        stepforward1 stepforwardcircle stepforwardcircle1 stopcircle ticket video videoslider`),
    ...variants('multimedia', `musicnode`, 'solid'),
    ...variants('multimedia', `musicnote`, 'regular thin'),
    ...variants('natureecology', `accumulator accumulator1 bicycle biofuel biooil biooil1 cactus composting desert desert1 earthandmoon
        earthandmoon1 earthhightemperature earthlowtemperature earthtemperature ecobag ecobattery ecobattery1
        ecobattery2 ecobottle ecobox ecobox1 ecobulb ecocar ecocare ecocare1 ecoelectrical ecoenergyplug
        ecoengine ecofuel ecolocation ecology ecolove ecomanagement ecoplasticbag ecosocket ecotag ecowater
        electriccar electriccar1 electrofuel energy energydevelopment forest fullbattery globalwarming
        greenearth greenhouse greenhouse1 greeninnovation greenthink halfbattery halfearthforest iceberg
        landscape loveearth lowbattery motherearthday mountain natureenergy naturelove natureprotection
        natureprotection1 nobattery nooil nooil1 noplasticbag nopower oil oilbarrel planting plasticfree
        purifiedwater recycle recyclebin recyclebin1 renewableenergy renewablewater reuse safewater
        savetheworld solarenergy solarenergy1 solarpanel sprout sprucetree sprucetree1 sun sun1 sunrise
        sunset tree tree1 trees trees1 trees2 treetrunk volcanomountain water waterenergy`),
    ...variants('networking', `briefcase calendar call channel chat chat1 clouddata connection contact cv database datasharing
        device email fist folder globegrid hi5 home idea link meeting mobilephone monitor network network1
        networkdevice networking networklock networkoptimization networkprotection office oportunity scan
        scanuser search searchbar serverconnect servernetwork share sitemap targetaudience team user
        usernetwork usertagged visitingcard webcam website world`),
    ...variants('payment', `applepay bank bank1 bill bill1 bitcoin bitcoin1 cashwithdrawal click creditcard creditcard1
        creditcardcheck creditcardminus creditcardplus creditcardtimes currencyexchange currencyexchange1
        deposit deposit1 dollar euro insertcoins invoice invoice1 mastercard mobilephone mobilephone1 money
        paycoin paycreditcard paymoney pound profit refund ruble tax taxcheck transfer wallet wallet1
        walletcoins walletmoney withdrawal withdrawal1 yen`),
    ...variants('payment', `paycreditcard1 paymoney1`, 'solid'),
    ...variants('payment', `paycreditcard_2 paymoney_2`, 'regular thin'),
    ...variants('personalcomputer', `atacable audioinport audiooutport bioschip bioschip1 bluetoothcard bluetoothcard1 bluetoothcard2 chip
        chip1 cmosbattery cmoschip coolprocessor dvdrom dvdrom1 dvdromexternal dviport ethernetcard
        ethernetport floppydisk floppydisk1 gamingkeyboard gamingkeyboard1 gamingmouse gamingmouse1
        gamingpccase gamingpccase1 gamingpccase2 gamingram gamingram1 gamingram2 gpucard gpucard1 gpucard2
        gpucard3 gpucard4 gpuoverheat gpupower gpuspeed harddisk harddisk1 hddexternal hddexternal1 hdmiport
        headset headset1 heatsink heatsink1 keyboard keyboard1 laptop laptop1 liquidcooling liquidcooling1
        monitor monitor1 monitor2 monitor3 monitor4 motherboard motherboard1 mouse mouse1 mouse2 mouse3
        overheatprocessor pccase pccase1 pccase2 powerport powersupplyunit powersupplyunit1 processor
        processor1 processorpower processorspeed processortemperature projector ps2port psupower ramcard
        ramcard1 satacable sdcardport soundcard speaker speaker1 ssd ssd1 ssdexternal ssdexternal1
        thermalpaste thermalpaste1 usb3port usbcport usbdrive usbport vgaport webcam webcam1`),
    ...variants('realestate', `airconditioner apartment application bigglamourous billboard briefcase brochures building computer
        construction contract conversation direction discount elevator engineer expensivehouse familyhouse
        favorite garage garden gate home house houses interiordesign key key1 list locationpoint mansory
        mapmaker megaphone money paycreditcard paycreditcard1 plans presentation property report sale search
        sold thumbsdown thumbsup transfer user users website website1`),
    ...variants('security', `barcode cctv cctv1 cloudlock cloudunlock computerlock computershield crosshair doubleprotection
        fileprotection fingerprint fingerprintscan homesecurity key key1 keyfolder keyhole keyhole1 keyhole2
        keyhole3 keyhole4 keyholecircle keyholeshield keyholesquare keyholesquarefull lock lock1 lock2 lock3
        lockfolder lockfolder1 messagelock networklock password password1 passwordlock paymentlock scan scan1
        scanuser scanvirus shield shieldfolder shieldfolder1 shieldslash smartphonelock smartphoneshield spy
        ssl unlock unlock1 unlock2 unlockfolder userpassword virus`),
    ...variants('shape', `circle circleandoctagon circleandpentagon circleandpolygon cube cube1 cubes decagon diamond diamond1
        division dodecagon geometris geometris1 geometris2 geometry heart heptagon minus multiply octagon
        oval pentagon pie plaque plus polygon pyramid rectangle righttriangle semicircle square
        squareandcircle squareandoctagon squareandpentagon squareandpolygon squareandtriangle squareshape
        star starsun trapezoid triangle triangleandcircle triangleandoctagon triangleandpentagon
        triangleandpolygon`),
    ...variants('shippinganddelivery', `24hours add airplane barcode bill blocked box boxes boxopen boxopen1 boxopen2 calculator call call1
        cancel cancel1 cargoboat cashondelivery cashondelivery1 chat checklist clipboard clipboard1 container
        container1 conveyorbelt creditcard customerservice delete delivery deliverybike deliveryman
        deliverytruck deliverytruck1 done donothook drone exclamationmark favorite fragile fragile1 global
        homedelivery homedelivery1 inspection laptop loading loading1 locationmark locationmark1 magnifier
        mail money ontime package package1 padlock parachute parcel payment pending postbox premium
        processing product protected protected1 qrcode recycle refund refund1 return route safe schedule send
        shelf sideup size size1 smartphone smartphone1 star statistic success success1 support target
        thumbdown thumbup trolley trolley1 umbrella warehouse warehouse1 weightscale weightscale1 woodenbox
        worldwide worldwide1`),
    ...variants('shoppingecommerce', `addtobag addtobag1 addtocart addtocart1 addtocart2 addtocart3 addtofavorite addtofavorite1
        airconditioner archery audiodevice babybottle backpack badminton baloon barter basket battery
        beverage bicycle billiard book boots boots1 boxing breakfast breakfast1 briefcase buy buyer camera
        camerabag camerabatterycharger cameraflash cameraflash1 cameralens cameralighting cameralighting1
        cameramicrophone camping cannedfood canvas cart cart1 cartreminder cartreminder1 cashondelivery
        cereal charger charger1 chargercable chat chat1 childrenbook comedybook comicbook comicbook1 console
        controller controller1 cookbook courier cpu creditcard creditcard1 crimebook datastorage debitcard
        disc discount discount1 diving donate donate1 drone earphone earphone1 ebook educationbook emoney
        ereceipt ereceipt1 facecleanser fantasybook favorite favorite1 fictionbook filmroll filmroll1
        filmroll2 filter firstaid firstaidkit fish fishing fitness flower folder foodbook frozenfish
        gamevoucer gardenbook gift glasses gloves golf grid grid1 handbag headphone healthbook helmet help
        help1 highheels historybook home home1 hoodie housebook iceskate info info1 ingredient iron keyboard
        kidstoy knife knife1 lamp laptopbag lipstick liquidsoap list list1 location login login1 logout
        logout1 lubricant lubricant1 magazine mailing manualbook map marketplace mathbook mathbook1 meat
        mediaplayer medicalequipment medicine medicine1 memorycard memorycard1 microphone microphone1 milk
        mobilephone mobilephone1 monitor mouse musicinstrument nailgel necklace networkdevice nonfictionbook
        notebook notification notification1 orderlist packagetracking packagetracking1 packet packet1 packet2
        packet3 packetpickup packets packing packing1 packing2 packingcost paintbucket paintingtool
        paintingtool1 paintingtool2 pan paper parking parking1 parking2 parking3 payment perfume petbowl
        phonecasing phonecredit photoalbum picturebook pillow plant plantbook plate poetrybook poloshirt
        powerbank powerbank1 printer productreview productreview1 profile projector projector1 psychologybook
        recommendation recommendation1 remote repairbook ricecooker ring rollerskate romancebook roomheater
        safebox search securitycamera sell seller setting setting1 sewing sewingkit shampoo share share1
        shipping shipping1 shippingcost shirt shoes shoppingbag shoppingbag1 shorts simcard skateboard skirt
        sleevelessshirt slingbag smartwatch snack soap sock software sortascending sortdescending stationary
        steeringwheel suitcase suitcase1 survivalbook sweater tablet tabletennis tableware telephone
        television tennis textbook thrillerbook thumbdown thumbup tie tool toothbrush toothpaste totebag
        travelbook tripod trousers trustedseller trustedseller1 tshirt turtleneckshirt umbrella unbox unbox1
        unreadchat unreadchat1 vacuum verifiedseller videocamera videogame vinyl virtualreality
        virtualreality1 walkietalkie wallet warning washingmachine watch waterheater wedges whiteboard`),
    ...variants('shoppingecommerce', `cameramicrophone1`, 'solid'),
    ...variants('shoppingecommerce', `microphonecamera1`, 'regular thin'),
    ...variants('smarthome', `add airconditioner alarm cctv cctv1 cleaningrobot cleaningrobot1 connection connection1 delete error
        eyescanner favorite fingerprint fingerprintscan fingerprintscan1 firedetector handsensor handsensor1
        home home1 home10 home2 home3 home4 home5 home6 home7 home8 home9 humidity humidity1 internet lock
        microphone monitor rating remote router router1 router2 router3 scan scan1 secure sensor sensor1
        smartairconditioner smartalarm smartalarm1 smartcctv smartcctv1 smartdoor smartfan smartfirealarm
        smartfirealarm1 smartfireplace smartgarage smartgate smartgate1 smartgate2 smartheating smarthome
        smarthome1 smarthome2 smarthome3 smarthome4 smartkey smartkey1 smartlight smartlight1 smartlight2
        smartmonitor smartphone smartphone1 smartphone2 smartplug smartpowerbutton smartremote smartremote1
        smartspeaker smartswitch smarttv smarttv1 smartwatch smartwatch1 smartwatchandmobile smartwindow
        success thumbsdown thumbsup tv tv1 unlock unsecure user users voiceassistant voiceassistant1
        voiceassistant2 voicesensor voicesensor1 voicesensor2 wifi wifi1`),
    ...variants('socialmedia', `addinstagramreel addinstagramstory addinstagramtv addphoto addvideo addwhatsappstatus
        addwhatsappstatus1 addwhatsapptextstatus ads album applepay applepay1 archivechats atsign badoo baidu
        bebo behance blogger brightkite bubbly bubbly1 bump buzznet camera cargo caringbridge classmates
        clubhouse collection contact couchsurfing crunchyroll delicious deviantart devicetheme directmessage
        discord discordnitro discordpodcast douban doublecheck dribbble edit ello email emailopen emoticon
        event event1 explore facebook facebookgaming facebookjobs facebookpage facebookpage1 facebookstory
        facebookwatch facerecognition filmaffinity flickr float float1 forwardmessage foursquare friendfeed
        friendster gab giphy goodreads google googlebuzz googlemail googleplus googletalk groupme
        groupvideocall hangout hastag hootsuite imgur imgur1 inbox influenster instagram
        instagramhighlightstory instagramreel instagramshop instagramstory instagramtv italki itunes
        kickstarter kik kwai lastfm level1discordboost level2discordboost level3discordboost lineattachfile
        lineopenchat linetoday linkedin livebroadcast livestreaming login login1 logout logout1 lovedpost
        marketplace marketplacelisting mastercard mastercard1 medium medium1 medium2 meetme messenger meta
        microsoftteam mix mixi mixx mocospace myspace myspace1 netvibes network newcall newpost newpost1
        newsfeed newsvine nextdoor opendiary orkut paypal peanut pending peoplenearby periscope photo
        pinterest playstore posterous privacy qrcode qrcode1 quora qzone ravelry reddit roblox rumble rumble1
        scanqrcode sharedpost singlecheck skype slashdot snapchat snapfish soundcloud steemit sticker
        subscription tagged taringa teamviewer technorati telegram thedots thumbdown thumbup tiktok tout
        tribe tumblr twitch userblock userchannel userfacebookinformation usernetwork usertagged usertagged1
        usertaggedpost uservideo valence verified verified1 vero videocamera virb vkontakte wattpad whatsapp
        whatsappbusiness whatsappnewchat whatsappnewchat1 whatsappstatus whatsapptag worldwide xanga xboxlive
        xing yahoo yammer yammer1 youtube youtubegaming youtubegaming1 youtubemusic youtubeplaylist
        youtubestudio yubo`),
    ...variants('sport', `archery archery1 award award1 backpack backpack1 badminton badminton1 badmintoncourt bandage baseball
        baseballball baseballfield basketballball basketballfield basketballhoop basketballhoop1
        basketballjersey basketballjersey1 beachsoccer bicycle billiard bowling bowling1 bowlingball boxing
        boxing1 brokebone card certificate chess corner diving diving1 doping dumbbell dumbbell1 femaleplayer
        fencing firstaidkit fishing footballamerican footballamerican1 footballhelmet footballshoe
        gamestructure gamestructure1 glove golf golf1 helmet helmet1 hockeystick hockeysticks iceskate idcard
        jersey kayak maleplayer medal medal1 net punchbag racing referee ringsathletic rollerskate shoe
        shorts skateboard skateboard1 skatepark soccerball soccerfield sock socks sportjacket sportjacket1
        stadium stage stage1 stopwatch surfing surfing1 swimming swimmingpool tabletennis tabletennis1 team
        team1 tennisball tennisball1 tenniscourt timetable track trophy trophy1 tshirt volleyballball whistle`),
    ...variants('spring', `acorn acorns balloon barbecue bee bird birdandworm blueberry brokenegg butterfly colddrink duck
        eggpainted flowergrowing grape hammock happysun housefence icecream icecream1 juice juice1 kite
        ladybug limonade mite painting paperboat paperwindmill plantleaf popsicle rainbow reeds sapling
        shovelandrake skewers stickwithleaf strawberry sunglasses sunglasses1 sunset sunwithcloud
        thermometerplus tree treestump tulip tulips umbrella wateringcan witheredflower`),
    ...variants('startup', `analysis analysis1 announcement binocular brainstorm brand brand1 branding brandlift brandlift1
        briefcase businesscorrespondence checklist coffee coin coins contract correspondence correspondence1
        correspondence2 cost creative crowdfunding deadline decision decision1 development discover discovery
        discovery1 distribution distribution1 ecommerce expense financialgrowth financialgrowth1
        financialmanagement financialstrategy financialtarget financialup focus focus1 funding funding1 goal
        growth handshake hourglass idea idea1 initialpublicoffer initialpublicoffer1 initialpublicoffer2
        investment investment1 launch learning marketresearch medal money moneybag moneymanagement motivation
        office packing packing1 payperclick piechart piggybank piggybank1 planning presentation pressrelease
        product productgrowth productidentity productlaunch productoffer productrelease profit profit1
        prototype puzzle research research1 research2 revenue revenueincrease review rookpiece signature
        solution structure target team teamwork testimonial thropy vision webpage`),
    ...variants('strategy', `abacus achievement agenda brain calculator calendar chart chat chess compass contract diamond email
        eyescan flag flowchart flowchart1 folder funnel goal growth handshake idea ladder linegraph magnet
        manager maze megaphone milestone network objective planning podium presentation presentation1
        protection report research rocket setting skills strategy suitcase target team tictactoe trophy
        usernetwork workflow`),
    ...variants('summer', `airconditioner anchor beach beach1 beach2 beach3 beachball beachball1 beachtowel beachtowel1
        beachumbrella beachumbrella1 boat boat1 bucket coconut coconut1 coconut2 deckchair deckchair1
        deckchair2 diving diving1 fan fan1 fedorahat fins fins1 footstep hammock handfan handfan1
        hottemperature icebox icebox1 icecream icecube icecube1 icedrink icedrink1 inflatablepool
        inflatablepool1 jetski jetski1 kayak kite kite1 lemonade lemonade1 lifebuoy lifebuoy1 palmtree
        palmtree1 pamelahat pineapple popsicle popsicle1 rudder sandbucket sandcastle sandcastle1 sandrake
        sandrake1 sandshovel shell shell1 shorts sleevelessshirt slipper slipper1 slipper2 smallshovel
        softdrink softdrink1 starfish suitcase suitcase1 summerseason sun sun1 sun2 sunglasses sunscreen
        sunscreen1 sunset surfboard surfboard1 swimming swimmingpool temperatureincrease thermometerplus
        towel towel1 tshirt volleyball waterbottle watergun watergun1 watermelon windsurfer`),
    ...variants('transportation', `adventuremotorcycle atv bajaj bajajfront battery bicycle bicyclefront bigtruck boxcar boxcar1
        boxcarfront brigship bus bus1 busfront caferacer caferacerfront campervan caravan caravan1 caravan2
        carbioretcar carbioretcarfront carfront carkey choppermotorcycle choppermotorcyclefront coaltraincar
        cobleship cobleshipfront containership containershipfront coupecar cranetruck cranetruckfront
        cruisermotorcycle cruiseship cruiseshipfront cuvcar dieselcar dieselcar1 electriccar electriccar1
        electriccar2 helicopter helicopter1 helicopterfront hotairballon hotairballon1 hybridcar microcar
        minivan monstertruck monstertruckfront mopedmotorcycle motorcross nakedmotorcycle oilbottle
        oilbottle1 passengertraincar petrol pickupcar plane planefront planefront1 planefront2 planefront3
        roadstercar sailboat sailboatfront scooterfront scootermotorcycle seatbelt sedancar smallferry
        smallferryfront smallyacht smallyachtfront snowmobile sportcar sportmotorcycle sporttouristmotorcycle
        steamtrain steeringwheel streetmotorcycle supercar supercarfront suvcar tankership tankershipfront
        tanktraincar tanktraincar1 taxi taxifront touringmotorcycle tracktor tractorfront train train1
        trawlership trawlershipfront trialmotorcycle tricyclemotorcycle truck truckfront truckfront1 van
        welltraincar windsurfer windsurferfront`),
    ...variants('traveling', `1star 20kgbaggagelimit 2star 30kgbaggagelimit 3star 4star 5star actioncam actioncam1 airconditioner
        airportpin atomium backpack backpack1 baggage baggage1 baggage2 baggage4 baggage5 baggagearea
        baggagedelay baggagedelay1 baggagedelay2 baggageprotection baggageprotection1 baggageprotection2
        bathtub bed bigben boat breakfast breakfast1 busticket busticket1 calendar calendar1 camera camera1
        camp canceled canceledbusticket canceledbusticket1 canceledflightticket canceledflightticket1
        canceledtrainticket canceledtrainticket1 chargerport checkedbaggage checkedbaggage1 checkedbaggage2
        checkin checkout compass compass1 compass2 delayed delayed1 delayed1_2 delayed_2 departure departure1
        destination directionsign directionsign1 directionsign2 door doublebed eiffeltower entertainment
        excludebaggage flag flightduration flightticket flightticket1 forkandknife forkandspoon forkandspoon1
        goldengate guestanddoor guidebook hotel hotelpin keycard landing lift location location1 luggage
        luggage1 map map1 mappin mappin1 maps maps1 moaistatue moneyexchange moneyexchange1 moon neckpillow
        nomeal origin parking parking1 parking2 parking3 parking_2 passport personalaccidentprotection
        pinnedworld pisatower plane planetransit polaroid polaroid1 polaroid2 polaroidcamera polaroidcamera1
        receptionistbell refund reschedule return return1 route route1 route2 route3 seat seat1 singlebed
        smokefree spoonandknife stonehenge suitcase suitcase1 suitcase2 suitcase4 suitcase5 swimmingpool
        takeoff trafficsign trainticket trainticket1 traintransit travelbook travelbook1 travelbook2
        travelguide travelguide1 travelguide2 tripduration twinbed usbport verifiedbusticket
        verifiedbusticket1 verifiedflightticket verifiedflightticket1 verifiedtrainticket
        verifiedtrainticket1 visa welcomesign wifi wintertravelguide world worldmap worldmap1`),
    ...variants('users', `addfriend bookreader changeuser changeuser1 changeuser2 clouduser deletefriend femaleuser location
        location1 maleuser scanuser user user1 user10 user11 user12 user13 user2 user3 user4 user5 user6
        user7 user8 user9 userbook usercheck usercircle usercircle1 userclock useredit userfolder userfolder1
        userfolder2 userkey userlock userminus userpassword userplus users users1 usershield usersquare
        usersquare1 usertimes userwallet userwallet1`),
    ...variants('users', `child1 male1_user`, 'solid'),
    ...variants('videomovies', `1080ptelevision 2ktelevision 3dglasses 3dtelevision 4ktelevision 5ktelevision 720ptelevision
        8ktelevision action audiomixer audiomixer1 audiomixer2 audiomixer3 audiomixer4 avifile avifile1
        backward beverage biography bluraydisc bluraytelevision camera cameraoff cd cinemaprojector
        cinemaprojector1 clapper clapper1 clapperopen clapperopen1 comedy crime director directorschair
        directorschair1 directorscommand directorscommand1 directorsmegaphone directorsmegaphone1 disc
        documentary drama dvd fantasy fhdtelevision filmediting filmframe filmframe1 filmframe2 filmframe3
        filmframes filmroll filmroll1 filmroll2 filmroll3 filmroll4 filmroll5 filmroll6 forward hdtelevision
        historical horror megaphone megaphone1 mistery movieclip music music1 musical musicoff musicoff1
        mutebutton nextbutton pausebutton playbutton playontelevision popcorn popcornandbeverage
        previousbutton projector projector1 romance scifi sport stopbutton survival thriller ticket ticket1
        ticket2 ticket3 ticket4 ticket5 ticketbox tvshow uhdtelevision vcd video videofile videofile1
        videofolder videofolder1 videooff videorecorder videorecorder1 videorecorder2 volumedownbutton
        volumeupbutton war western`),
    ...variants('weather', `bigwaves capillarywaves cardinaldirection celciusthermometer cloud cloudrainbow cloudy cloudy1
        cloudynight cloudynight1 coldraindrop coldtemperature cresentmoon drizzle drizzlenight
        farenheitthermometer fog frosty fullmoon gibbousmoon hail haildrop hailnight hailsunny halfmoon
        hightemperature hottemperature lowtemperature mist moon moon1 nightfog nightfrosty nightmist
        nightovercast nightrain nightrain1 nightsleet nightsnowing nightwindyrain nightwindyshower
        nightwindysnowing overcast overcastfog overcastmist partlycloudynight partlycloudynight1 partlysunny
        partlysunny1 rain rain1 rainbow raindrop shower shower1 showernight showernight1 sleet snow snowing
        sun sun1 sunnydrizzle sunnyfog sunnyfrosty sunnymist sunnyrain sunnyrain1 sunnyshower sunnyshower1
        sunnysleet sunnysnowing sunnythunderstrom sunnywindy sunnywindyrain sunnywindyshower
        sunnywindysnowing sunrise sunset sunset1 sunset2 swellswaves thermometer thunder thunder1
        thundernight thunderstrom thunderstromnight thundersunny umbrella wind windsock windsock1 windwaves
        windy windynight windyovercast windyrain windyshower windysnowing`),
    ...variants('webseo', `3dwebsite adwebsite analysiswebsite analysiswebsite1 articlewebsite bestsolution blockedwebsite
        blockedwebsite1 bookmarkwebsite bookwebsite buildwebsite chatwebsite cleancode clickmanagement
        clientsearch cloudoptimization cloudwebsite codingwebsite datamanagement datatraffic
        decreasepeformance downgraphwebsite downloaddata downloadmanagement downloadwebsite
        ecommerceoptimization ecommercewebsite emailwebsite errorwebsite errorwebsite1 financemanagement
        forbiddenwebsite forbiddenwebsite1 forumwebsite globewebsite graphupwebsite imagewebsite
        incognitowebsite increasepeformance jobsearchwebsite keywordoptimization keywordresearch linkwebsite
        loadingwebsite loadingwebsite1 localseo lockedwebsite mailmanagement mapwebsite musicwebsite
        networkoptimization networkprotection optimizationsecure optimizationshield optimizationwebsite
        payperclick placeoptimization portfoliowebsite refreshwebsite searchbar searchoptimization
        searchresult searchwebsite securewebsite seo seoaudit seolisting seomonitoring seopeformance
        seostrategy seotag seotagoptimization shieldwebsite sitemap socialmediawebsite solution
        storagewebsite studywebsite target target1 targetaudience targetoptimization timemanagement
        trafficoptimization unlockedwebsite uploaddata uploadmanagement uploadwebsite videowebsite
        warningwebsite webpageerror website website1 websiteaudit websitehome websitelayout
        websiteperformance websiteranking websitesetting websitetraffic`),
    ...variants('wedding', `album award balloon bed bouquet bow bride brokenheart budget calendarheart camerarecord chat cupcake
        cupidbow desserts diamond drink earing female gift groom guestlist heartlock hearts hearts1 highheels
        honeymoon lipstick lock love love1 lovedpost lovesignal male message microphone mosque necklace ring
        ring1 rings suit tag vinyl wedding weddingarch weddingcake weddingcar weddingdress weddinginvitation`),
    ...variants('winter', `bonfire bonfire1 boot cablecar candle candle1 card caution cautionfallingice chimney coldtemperature
        fallingice fireplace firewood fishing frosty hail haildrop heater heater1 hockeystick hoodie hotdrink
        hotdrink1 hotspring hotspring1 iceberg iceberg1 icecube icehockey iceskate iceskate1 icicle icicle1
        igloo igloo1 lantern log lowtemperature matches mitten mitten1 northpole northpole1 pinecone pinetree
        pinetree1 scraft shovel ski skigoogle skipole skis sled sleigh snow snow1 snowball snowballfight
        snowballfight1 snowboard snowflakes snowfootprint snowglobe snowglobe1 snowhouse snowhouse1 snowing
        snowman snowman1 snowmobile snowmobile1 snowmountain snowplow snowplow1 snowshovel sock sock1
        stalactite stalactite1 sweater temperaturedecrease thermometerminus thermos thermos1 ticket ticket1
        tree winterearmuff winterhat winterhat1 winterscarf winterscarf1 winterseason wintertag wintertag1
        wintertire wintertire1`),
    ...variants('winter', `snowcube`, 'regular thin'),
    ...variants('winter', `snowcube1`, 'solid'),
    ...variants('winter', `snowmontain1`, 'thin'),
    ...variants('winter', `snowmountain1`, 'regular solid'),
];
export type IconId = typeof validIconIds[number];
