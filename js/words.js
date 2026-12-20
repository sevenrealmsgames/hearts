/* Hearts of the Fifty-Two: every name, pastime and little story. All written for this game.
   {a} and {b} are people. {a.he} {a.him} {a.his} {a.He} follow them. {a.of} is their pastime ("bees"), {a.gift} something from it, {a.oops} a mishap, {a.brag} a boast. */
(function(root){'use strict';const W={};
W.F='Rosa Nell Olive Amara May Wren Ivy Esther Priya Hana Grace Molly Zadie Leela Beth Clara Dot Edie Fern Gwen Honor Ines June Kezia Lila Maeve Nora Opal Pearl Ruth Sadie Tilly Una Vera Willa Yuki Ada Bea Cora Dinah Elsie Flo Greta Hetty Imani Joy Kaya Lottie Mei Nia Orla Poppy Rhona Suki Thea Amina Bridie Daisy Faye Hazel Iris Joan Kitty Lucy Mabel Noor Peggy Rita Sylvie Tess Winnie Zora'.split(' ');
W.M='Tom Sam Kit Ben Finn Arlo Bert Cal Dev Eli Frank Gus Hugo Idris Jack Kofi Leo Max Ned Otis Perry Quinn Raj Silas Ted Umar Vic Walt Yusuf Zack Abe Bram Cyrus Dan Ewan Felix George Harry Ivan Jonah Ken Luca Miles Noah Oscar Pip Ralph Seth Toby Will Alfie Boris Clive Desmond Emil Fergus Gil Hamish Isaac Jude Kwame Lenny Monty Nico Omar Percy Rory Stan Theo Wilf'.split(' ');
W.FAMILY=['Rosewell','Golding','Clover','Delver'];W.HOUSE=['the red door','the yellow door','the green door','the blue door'];
/* what grown-ups love: of | gift | mishap | boast */
W.THINGS=`bees|a jar of honey|the bees got into the post office|forty jars this summer
the trombone|a slow tune through the window|the slide flew off and landed in the pond|every note of it by heart
marrows|a marrow the size of a dog|the prize marrow rolled down the hill|a marrow that needed two people to lift
jam|a jar of plum jam|the jam boiled over and stuck the kitchen door shut|nine kinds of jam on one shelf
pigeons|a pigeon feather for luck|the pigeons came home to the wrong house|a pigeon that once came back from Spain
crosswords|the answer to seven down|the pen ran out with one clue to go|the whole puzzle done before the tea went cold
knitting|a scarf that was rather long|the dog ran off with the wool|a jumper finished in one weekend
old clocks|a small clock that ticks too loudly|all the clocks struck thirteen|eleven clocks, all telling nearly the same time
baking|a warm loaf in a cloth|the loaf came out as hard as a brick|a cake with five layers that didn't lean
roses|one yellow rose|the goat ate the best rose|a rose nobody has a name for
fishing|two small trout|the biggest fish got away, hat and all|a fish as long as an arm, or near enough
kites|a paper kite|the kite got stuck on the church tower|a kite that stayed up for three hours
bird watching|a drawing of a wren|it turned out to be a leaf|an owl, twice in one week
bell ringing|a ring on the smallest bell|the bells rang at four in the morning|a whole hour without one wrong bell
painting|a small picture of the green|somebody sat on the wet paint|a painting that really does look like a horse
chess|a wooden knight, to bring back later|the cat knocked the king over|not one game lost since spring
mending chairs|a stool with all its legs|the mended chair came unmended under the vicar|a chair that no longer squeaks
bicycles|a bell for the handlebars|the brakes were on the other bicycle|the hill climbed without getting off
telling ghost stories|a story about the old mill|the ghost turned out to be the laundry|a story that kept the whole green awake
stargazing|a map of the winter stars|it was the lamp by the pond|a comet, or a very slow aeroplane
singing|a song, all six verses|the dogs joined in|the high note, and nobody's window broke
cheese|a piece of cheese in wax paper|people crossed the road for a week|a cheese older than the baby
mushrooms|a basket of mushrooms, the good sort|it was an old hat|a secret place in the wood
sheepdogs|a whistle that dogs love|the dog rounded up the choir|a dog that understands whole sentences
carving|a wooden duck|the duck looks like the mayor|a spoon so smooth you can see your face in it
map making|a map to the best blackberries|the map was upside down|every path in the valley, drawn by hand
soup|a pan of leek soup|somebody put sugar in for salt|a soup that cured the postman
puppets|a puppet of the mayor|the crocodile ate the curtain|a show with eleven puppets and only two hands
weather|a fair warning about Thursday|it rained on the fair anyway|the great storm guessed three days early
the allotment|a bag of beans|the scarecrow frightened the postman|beans as tall as the shed
dancing|a turn round the bandstand|both feet went left|a waltz that made two people cry
second-hand books|a book with a pressed flower in it|the shelf came down on the poetry|a first edition of something or other`.split('\n').map(l=>{const[of,gift,oops,brag]=l.split('|');return{of,gift,oops,brag}});
W.KID=`snails|a very good snail|the snails escaped in the bath|a snail called Lightning
puddles|a turn in the best puddle|the puddle was deeper than it looked|both boots completely full
dinosaurs|a fact about dinosaurs|the dinosaur got stuck in the drain|all the long names, even the hard ones
conkers|the second-best conker|the conker broke a window|a conker that has beaten twelve others
dens|a place in the den|the den fell on everybody|a den with two rooms
football|a go in goal|the ball went in the soup|nine goals, if you count the dog
drawing|a drawing with a lot of purple in it|it was on the wall|a picture that is definitely a horse
frogs|a frog, to look at, not to keep|the frog was in the teapot|a frog that came when it was called
climbing trees|a leaf from the very top|somebody had to fetch a ladder|the highest branch but one
magic tricks|a card, any card|the egg wasn't in the hat any more|a coin that really did disappear
being a pirate|a treasure map|the ship was the good table|an enormous amount of treasure
skipping|a go with the long rope|the rope got the lamp post|a hundred without stopping, nearly`.split('\n').map(l=>{const[of,gift,oops,brag]=l.split('|');return{of,gift,oops,brag}});
/* one line while the cards are being played. Sorted by who is meeting */
W.SAY={
any:['{a} stops to talk to {b}.','{a} and {b} share a bench.','{b} tells {a} about {b.his} {b.of1}.','{a} waves. {b} waves back.','{a} has {a.gift} for {b}.','{b} asks after {a.his} {a.of1}.','{a} and {b} talk about the weather.','{b} laughs at something {a} said.','{a} tells {b} that {a.oops}.','{a} walks {b} round the green.','{b} holds the gate for {a}.','{a} and {b} compare shoes.','{b} owes {a} a cup of tea.','{a} boasts of {a.brag}.','{b} heard that {b.oops}. {a} saw it.','{a} and {b} agree about something, for once.'],
kids:['{a} and {b} are up to something.','{a} shows {b} {a.gift}.','{a} races {b} to the tree.','{a} and {b} have sworn an oath.','{b} dares {a}. {a} does it.','{a} and {b} are muddy.','{b} has a secret. {a} knows it too.','{a} swaps a button for {b.gift}.','{a} and {b} are hiding from somebody.'],
baby:['{b} sneezes. Everybody claps.','{a} pulls a face at {b}.','{b} has hold of {a.his} finger.','{a} tells {b} a long story.','{b} looks at {a} and laughs.','{a} takes {b} to see the ducks.','{b} has got {a.his} hat.'],
elder:['{a} remembers {b} when {b.he} was small.','{a} and {b} have seen fifty summers here.','{b} tells the one about the goat. {a} laughs anyway.','{a} and {b} are putting the world right.','{b} says it was colder in the old days. {a} agrees.','{a} and {b} need no hurry at all.'],
sweet:['{a} drops everything {a.he} is holding. Hello, {b}.','{a} and {b} have run out of things to say. Neither leaves.','{b} has combed {b.his} hair. {a} notices.','{a} gives {b} {a.gift} and goes pink.','{a} takes the long way round, with {b}.','{b} laughs at {a.his} joke. It wasn\'t a good joke.'],
wed:['{a} finds {b.his} glasses. They were on {b.his} head.','{a} and {b} hold hands the whole way home.','{a} saves {b} the last biscuit.','{b} hums. {a} knows the tune.','{a} and {b} argue about a map, fondly.'],
kin:['{a} straightens {b.his} collar.','{a} has brought {b.his} dinner.','{b} pretends not to know {a}.','{a} and {b} have the same laugh.','{a} tells {b} to wear a coat.'],
best:['{a} starts a sentence. {b} finishes it.','{a} and {b} are laughing before they sit down.','{b} always saves {a} a seat.','{a} and {b} have their own handshake.']};
/* the little stories told at the end of a hand */
W.TALE={
friend:['{a} lent {b} {a.gift}. {b} brought back something in return, and stayed for supper. They are friends now.','{a} and {b} both reached for the last bun. They cut it in half, and that was that. Friends.','It turns out that {a} and {b} have been looking at the same stars from two different windows. They have started waving.','{b} told {a} the whole story of how {b.oops}. {a} laughed so hard that {a.he} had to sit on the wall. They are friends now.','{a} said {b.his} {b.of1} was "not bad at all". From {a}, that is practically a medal. They are friends now.','{a} and {b} got caught in the rain and shared one umbrella. By the time it stopped, neither of them had noticed.'],
kidfriend:['{a} and {b} are best friends for ever, as of this morning. There is a certificate.','{a} let {b} hold {a.gift}. You don\'t do that with just anybody. They are friends now.','{a} and {b} have built something behind the wall. Nobody is allowed to ask. They are friends now.','{a} fell off the bench. {b} fell off too, to keep {a.him} company. They are friends now.'],
best:['{a} and {b} have had tea together every Thursday for so long that the teapot knows. Best of friends.','{a} was low this week. {b} turned up with {b.gift} and didn\'t ask any questions. Best of friends.','Somebody asked {a} who {a.his} best friend was. {a.He} looked surprised, and pointed at {b}.','{a} and {b} are starting a club for {a.of}. So far it has two members and a very long list of rules.'],
sweet:['{a} walked past {b.his} house three times today. The third time, {b} was waiting at the gate with two cups of tea.','{b} has started taking an interest in {a.of}. {b} has never been interested in {a.of}. Everybody has noticed.','{a} gave {b} {a.gift}. {b} has put it on the windowsill, where {b.he} can see it from everywhere.','{a} and {b} danced on the green after the lamps were lit. There wasn\'t any music.','{a} wrote {b} a letter, and then posted it through {a.his} own door by mistake. {b} thinks it is the best letter {b.he} nearly got.'],
ask:['{a} has been carrying a small box in {a.his} pocket for a week. Today {a.he} asked {b} to walk to the tree with {a.him}.','{a} practised a speech on the ducks. The ducks seemed to like it. Now {a.he} has gone to find {b}.','{a} asked {b} to hold {a.gift} for a moment. There was a ring tied to it.','{b} and {a} were mending the garden wall when {a} went quiet, put down the hammer, and asked {b} a question.'],
yes:['{b} said yes before {a} had finished. The bells are ringing, and somebody is crying into a napkin. It is the postman.','{b} said yes. Then {b.he} said it again, louder, for the people listening behind the wall.','"About time," said {b}. The whole green cheered.','{b} laughed, and cried, and said yes. There was cake by four o\'clock.'],
later:['"Not just yet," they agreed. They are still holding hands, so nobody is worried.','They have decided to wait a little. The ring is in the biscuit tin, where it is safe.'],
wed:['{a} and {b} have painted the kitchen. One of them wanted blue and one wanted green. It is now a colour nobody has a name for.','{a} mended the shed for {b}. {b} says it leans. {a} says it is leaning the right way.','{a} and {b} keep one diary. It says "tea" on every page.','{a} forgot what day it was. {b} didn\'t. There was a small cake, and {a} was forgiven.','{b} can\'t sleep when {a} is away. {a} went as far as the next village and came straight back.'],
baby:['{b} took three steps today, towards {a}. Then {b.he} sat down and looked very surprised.','{b} said a word. {a} is certain it was "{a}". Everybody else thinks it was "bread".','{a} sang to {b} for an hour. {b} is wide awake. {a} is asleep.','{b} has met the duck. {a} says they got on well. The duck hasn\'t said anything.'],
kin:['{a} taught {b} everything {a.he} knows about {a.of}. It took eleven minutes.','{b} has got {a}\'s ears. {a} says sorry. {b} says they\'re good for hearing cake.','{a} found a photograph of {b} as a baby, in the bath. {b} has asked for it back. {a} has had copies made.','{a} and {b} had a quarrel about a spoon, and then a long walk, and then supper.'],
kids:['{a} and {b} opened a shop on the wall. They sold one stone, to each other.','{a} and {b} dug a very deep hole. They found a worm, a spoon and dinner time.','{a} and {b} put on a play. It had a dragon, a wedding and two dragons. Everybody stood up at the end, because it was raining.','{a} told {b} that {a.oops}. {b} says that isn\'t even the worst thing that happened today.','{a} and {b} have lost a tooth each. They are the same tooth. They have compared.'],
elder:['{a} and {b} sat on the bench until the lamps came on. Neither of them said very much. It was one of the good ones.','{a} told {b} about a dance, sixty years ago. {b} was there too. They remember it completely differently.','{a} beat {b} at dominoes. {b} says the table moved.','{b} showed {a} how to send a photograph on the telephone. {a} has now sent everybody in the village a picture of {a.his} thumb.'],
mixed:['{b} asked {a} what it was like when {a.he} was young. {a} thought about it. "Muddier," {a.he} said.','{a} showed {b} how to do it properly. {b} showed {a} how to do it faster. They have agreed to disagree.','{b} climbed up to fetch {a.his} hat off the roof. {a} says {b} can have the hat.','{a} told {b} that {a.oops}. {b} has told everybody else.'],
any:['{a} has had {a.brag}. {b} has heard about it four times now.','{a} and {b} carried a piano across the green. Nobody has asked whose it was.','{b} borrowed a ladder from {a} in the spring. Today {b.he} brought back a different ladder.','{a} lost a button. {b} found a button. It isn\'t the same button, but it will do.','{a} made too much supper. {b} happened to be passing, for the third time.','You may have heard that {a.oops}. {b} helped to put things right, and only laughed twice.','{a} and {b} judged the {a.of1} competition. They gave everybody first prize, and ran.','{b} tried {a.his} {a.of1} for an afternoon. {a} has asked {b.him}, very kindly, to stop.','{a} asked {b} for directions to the station. There isn\'t a station. They had a lovely walk.','{a} and {b} saw a fox by the church at dusk. They stood so still that the fox got bored first.']};
W.SAIL=['{a} packed one small bag, kissed everybody twice, and sailed for the sunny islands with a flower in {a.his} hat.','{a} left {a.his} key under the pot, in case anybody needs a nap. {a.He} has gone where it is always warm.','{a} waved until the boat was only a dot. Then the dot waved too.','{a} gave away {a.his} best chair and took the second-best one. It is on a beach now, and so is {a.he}.'];
W.TOGETHER='{a} has kept a place beside {a.him} for {b}, who will follow before long.';
W.BORN=['{a} and {b} haven\'t slept, and have never been so happy.','{a} says the baby has {b.his} nose. {b} says the baby can keep it.','The whole green has been in to look. {a} and {b} are charging one biscuit each.','It was a quick, noisy night. {a} and {b} would like to thank the neighbours, and say sorry to them.'];W.COUSIN=['A little cousin from over the hill has come to live with {a}. There was a label on the blanket. It said "Thank you."','{a} has opened {a.his} home to a baby who needed one. The whole family is already quarrelling about who holds {c.him}.'];
W.HINTS=['People get on best with somebody a little older or a little younger. So play a card that\'s one higher or one lower.','A King and an Ace go together too. Grandparents always get on with babies.','Tap a pile to put a new card on it. Tap the pack, and the card goes wherever it helps most.','Wishes are worth three ordinary meetings. Friendships grow much faster.','You can take back as many moves as you like. Nobody minds.'];
W.SEASON=['Spring','Summer','Autumn','Winter'];W.DAY=['Early spring','Late spring','Midsummer','Harvest','Early autumn','Late autumn','First snow','Midwinter'];
const P={f:['she','her','her'],m:['he','him','his']},up=s=>s[0].toUpperCase()+s.slice(1);
W.fill=(t,w)=>t.replace(/\{([abc])(?:\.(\w+))?\}/g,(_,k,f)=>{const p=w[k];if(!p)return'';if(!f)return p.n;const q=P[p.x],g=p.love||W.THINGS[0];return f==='he'?q[0]:f==='him'?q[1]:f==='his'?q[2]:f==='He'?up(q[0]):f==='of'?g.of:f==='of1'?g.of.replace(/^(the|being a|telling) /,''):g[f]||''});
if(typeof module!=='undefined')module.exports=W;root.Words=W})(typeof window!=='undefined'?window:globalThis);
