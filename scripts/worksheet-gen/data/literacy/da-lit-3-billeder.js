/**
 * da-lit-3-billeder.js: the pictures of the Danish 3. klasse pages (Batch da-lit-3, 2026-12-28) with their one Danish name:
 * word = theme/noun of the library, art:<noun> of our own drawings, or d:<kind>-<id> drawn in code (_da-lit-k-art.js). Made by a script.
 */
'use strict';
const P = {};
for (const x of `
  abe=zoo animals/monkey; agern=miscellaneous/acorn; agurk=vegetables/cucumber; ananas=fruits/pineapple; and=farm animals/duck; appelsin=fruits/orange; arm=body parts/arm; badedragt=beach/swimsuit;
  badekar=around the house/bathtub; ballon=toys/balloon; bamse=toys/teddy_bear; banan=fruits/banana; ben=body parts/leg; bi=insects and bugs/bee; bibliotek=art:buecherei; bil=toys/car;
  bjerg=camping/mountain; bjørn=forest creatures/bear; blad=spring/leaf; blomme=fruits/plum; blomst=flowers/crocus; blyant=around the house/pencil; blå=colors/blue; blåbær=fruits/blueberry;
  bog=classroom/book; bold=toys/ball; bolle=bakery/bun; bord=around the house/table; brev=post office/letter; bro=art:holzbruecke; brød=bakery/bread; bukser=clothing/pants; bus=vehicles/bus;
  bænk=furniture/bench; bæver=forest creatures/beaver; bøgeblad=art:buchenblatt; båd=vehicles/boat; bål=camping/campfire; citron=fruits/lemon; cykel=toys/bicycle; delfin=animals/dolphin;
  drage=Things That Fly/dragon; drage_dyr=Things That Fly/dragon; druer=At the Supermarket/grapes; due=birds 2/pigeon; dukke=toys/doll; dør=around the house/door; dåse=At the Supermarket/can;
  edderkop=insects and bugs/spider; egern=camping/squirrel; elefant=animals/elephant; elg=animals/moose; finger=body parts/finger; fisk=animals/fish; fjer=easter/feather; fjernsyn=art:platt-tv;
  flag=art:dannebrog-flagstang; flagermus=forest creatures/bat; flaske=kitchen tools/bottle; fly=vehicles/airplane; fløjte=music/flute; fod=body parts/foot; frø=forest creatures/frog;
  fugl=spring/bird; fuglekasse=spring/birdhouse; færge=vehicles/ferry; får=farm animals/sheep; gaffel=kitchen tools/fork; gave=christmas/present; ged=farm animals/goat; giraf=zoo animals/giraffe;
  glas=kitchen tools/glass; globus=classroom/globe; gris=farm animals/pig; gryde=kitchen tools/pot; græs=spring/grass; grævling=forest creatures/badger; grød=breakfast/porridge; guitar=music/guitar;
  gulerod=vegetables/carrot; gynge=toys/swing; gås=farm animals/goose; haj=ocean life/shark; hammer=around the house/hammer; handske=accessories/glove; hane=farm animals/rooster; hare=art:hare;
  hat=accessories/hat; hest=farm animals/horse; hjerne=body parts/brain; hjerte=m:hjerte; hjort=camping/deer; hue=accessories/beanie; hund=animals/dog; hus=miscellaneous/house; hval=animals/whale;
  hvalros=winter/walrus; hveps=insects and bugs/wasp; hvidløg=vegetables/garlic; hylde=classroom/shelf; højhus=art:hochhaus; høne=farm animals/hen; hånd=body parts/hand;
  is=desserts and sweets/ice_cream; isbjørn=winter/polar_bear; jaguar=animals/jaguar; jakke=clothing/jacket; jordbær=fruits/strawberry; jordklode=classroom/globe; julehjerte=art:julehjerte;
  julekugle=christmas/ornament; julemand=christmas/santa; kage=bakery/cake; kakao=winter/cocoa; kam=around the house/comb; kamel=zoo animals/camel; kande=kitchen tools/pitcher; kane=christmas/sleigh;
  kanin=animals/rabbit; kartoffel=vegetables/potato; kasse=post office/package; kastanje=tree/chestnut; kat=animals/cat; kikkert=camping/binoculars; kiwi=fruits/kiwi; kjole=clothing/dress;
  klaver=music/piano; klokke=christmas/bell; kniv=kitchen tools/knife; knæ=body parts/knee; ko=farm animals/cow; kogle=camping/pinecone; kop=kitchen tools/mug; kort=camping/map;
  kost=around the house/broom; krabbe=beach/crab; krage=birds 2/crow; krone=accessories/crown; krukke=kitchen tools/jug; kylling=farm animals/chick; kælk=winter/sled; lam=farm animals/lamb;
  lama=farm animals/llama; lampe=around the house/lamp; lim=classroom/glue; lygte=camping/lantern; lyn=weather/lightning; lys=christmas/candle; løg=vegetables/onion; løve=zoo animals/lion;
  lås=around the house/lock; madpakke=art:madpakke-rugbrod; maling=activities/painting; mariehøne=insects and bugs/ladybug; maske=art:faschingsmaske; medalje=accessories/medal;
  melon=At the Supermarket/melon; mus=forest creatures/mouse; muslingeskal=beach/seashell; myg=insects and bugs/mosquito; myre=insects and bugs/ant; mælk=art:mjolkpaket-ensam; måge=birds 2/seagull;
  måne=camping/moon; net=beach/net; nisse=art:da-nisse; næse=body parts/nose; nøgle=around the house/key; odder=zoo animals/otter; orm=insects and bugs/worm; ost=At the Supermarket/cheese;
  pande=kitchen tools/pan; pandekage=breakfast/pancake; papegøje=birds/parrot; papir=classroom/paper; papirsdrage=spring/kite; penalhus=art:penalhus; pensel=around the house/brush; pige=toys/girl;
  pindsvin=forest creatures/hedgehog; pingvin=animals/penguin; plaster=art:pflaster; pose=At the Supermarket/bag; postkasse=art:postkasse-hus; pude=around the house/pillow; pyt=spring/puddle;
  pære=fruits/pear; pølse=At the Supermarket/sausage; raket=space/rocket; reb=camping/rope; rede=camping/nest; regn=spring/rain; regnbue=spring/rainbow; regnjakke=art:regnjacka;
  reol=furniture/bookcase; ring=accessories/ring; ris=art:schale-reis; rive=around the house/rake; robot=toys/robot; rose=flowers/rose; rygsæk=camping/backpack; ræv=animals/fox; rådyr=art:raadyr-hun;
  saks=around the house/scissors; sav=tools/handsaw; scene=music/stage; sejlbåd=beach/sailboat; seng=around the house/bed; skak=activities/chess; skal=beach/seashell; ske=kitchen tools/spoon;
  ski=winter/skiing; skib=vehicles/ship; skildpadde=forest creatures/turtle; skinke=At the Supermarket/ham; sko=clothing/shoe; skov=camping/forest; skovl=beach/shovel; skruetrækker=tools/screwdriver;
  sky=spring/cloud; skøjter=art:skridskor-hjalm; skål=kitchen tools/bowl; slange=zoo animals/snake; smør=At the Supermarket/butter; sne=d:ord-sne; snegl=forest creatures/snail;
  snemand=winter/snowman; sofa=around the house/sofa; sok=accessories/sock; sol=beach/sun; solsikke=flowers/sunflower; solsort=art:amsel; sommerfugl=insects and bugs/butterfly;
  sovepose=camping/sleeping_bag; spand=beach/bucket; spejl=around the house/mirror; sten=d:stein-1; stige=tools/ladder; stjerne=christmas/star; stol=around the house/chair; stork=birds 2/stork;
  støvler=camping/boots; suppe=art:suppe; svamp=art:karljohan; svane=animals/swan; sæk=christmas/sack; sæl=ocean life/seal; sø=camping/lake; søstjerne=beach/starfish;
  tallerken=around the house/plate; tand=body parts/tooth; tandbørste=around the house/toothbrush; tang=ocean life/seaweed; taxa=vehicles/taxi; telefon=art:alypuhelin; telt=camping/tent;
  terning=toys/dice; tiger=animals/tiger; tog=art:regionaltog; tomat=vegetables/tomato; traktor=vehicles/tractor; trappe=around the house/stairs; tromme=music/drum; trompet=music/trumpet;
  træ=tree/apple; trøje=clothing/sweater; tunge=body parts/tongue; tæppe=around the house/rug; tå=body parts/toe; ubåd=vehicles/submarine; ugle=camping/owl; ulv=animals/wolf;
  ur=around the house/clock; vaffel=bakery/waffle; vand=At the Supermarket/water; vandflaske=kitchen tools/bottle; vandmelon=summer/watermelon; vante=accessories/mitten; vase=around the house/vase;
  ventilator=around the house/fan; vest=accessories/vest; vindue=around the house/window; xylofon=music/xylophone; zebra=zoo animals/zebra; æble=fruits/apple; æg=bakery/egg; æsel=farm animals/donkey;
  ø=beach/island; øje=body parts/eye; øre=body parts/ear; ørn=art:havsorn;`.split(/;\s*/)) { const i = x.indexOf('='); if (i > 0) P[x.slice(0, i).trim()] = { p: x.slice(i + 1).trim() }; }
module.exports = P;
