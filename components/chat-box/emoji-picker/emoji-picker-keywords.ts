/** Discord's English search words for its own emoji, by the first name of each. Words that are part of a name are left out. */
const WORDS = `
grinning:cheerful,cheery,happy,laugh,nice,smile,smiling,teeth smiley:awesome,big,eyes,face,grin,grinning,happy,mouth,open,smiling,teeth,yay
smile:eye,eyes,face,grin,grinning,happy,laugh,lol,mouth,open,smiling grin:beaming,eye,eyes,face,grinning,happy,nice,smile,smiling,teeth
laughing:closed,eyes,face,grinning,haha,hahaha,happy,lol,mouth,open,rofl,smile,smiling,squinting
face_holding_back_tears:admiration,aww,cry,embarrassed,feelings,grateful,gratitude,joy,please,proud,resist,sad
sweat_smile:cold,dejected,excited,face,grinning,mouth,nervous,open,smiling,stress,stressed joy:crying,face,feels,funny,haha,happy,hehe,hilarious,laugh,lmao,lol,rofl,roflmao,tear
rofl:crying,face,funny,haha,happy,hehe,hilarious,joy,lmao,lol,roflmao,tear smiling_face_with_tear:glad,grateful,happy,joy,pain,proud,relieved,smile,smiley,touched
relaxed:happy,outlined,smile blush:eye,eyes,face,glad,satisfied,smile,smiling
innocent:angel,angelic,angels,blessed,face,fairy,fairytale,fantasy,halo,happy,peaceful,smile,smiling,spirit,tale slight_smile:happy upside_down:hehe,smile,upside-down
wink:flirt,heartbreaker,sexy,slide,tease,winks relieved:calm,peace,relief,zen heart_eyes:143,bae,face,feels,heart-eyes,hearts,ily,kisses,love,romance,romantic,smile,xoxo
smiling_face_with_3_hearts:adore,crush,ily,love,romance,smile,you kissing_heart:adorbs,bae,blowing,face,flirt,ily,love,lover,miss,muah,romantic,smooch,xoxo,you
kissing:143,date,dating,flirt,ily,love,smooch,smooches,xoxo,you kissing_smiling_eyes:143,closed,date,dating,face,flirt,ily,kisses,love,night,smile
kissing_closed_eyes:143,bae,blush,date,dating,face,flirt,ily,kisses,smooches,xoxo yum:delicious,eat,face,food,full,hungry,savor,smile,smiling,tasty,yummy
stuck_out_tongue:awesome,cool,face,nice,party,stuck-out,sweet stuck_out_tongue_closed_eyes:face,gross,horrible,omg,squinting,stuck-out,taste,whatever,yolo
stuck_out_tongue_winking_eye:crazy,epic,face,funny,joke,loopy,nutty,party,stuck-out,wacky,weirdo,yolo zany_face:crazy,eye,eyes,goofy,large,small
face_with_raised_eyebrow:disapproval,disbelief,distrust,emoji,hmm,mild,skeptic,skeptical,skepticism,surprise,what face_with_monocle:classy,fancy,rich,stuffy,wealthy
nerd:brainy,clever,expert,geek,gifted,glasses,intelligent,smart sunglasses:awesome,beach,bright,bro,chilling,cool,face,rad,relaxed,shades,slay,smile,style,swag,win
disguised_face:eyebrow,glasses,incognito,moustache,mustache,nose,person,spy,tache,tash star_struck:excited,eyes,face,grinning,smile,star-struck,starry-eyed,wow
partying_face:bday,birthday,celebrate,celebration,excited,happy,hat,hooray,horn head_shaking_vertically:nod,yes
smirk:boss,dapper,flirt,homie,kidding,leer,shade,slick,sly,smug,snicker,suave,suspicious,swag unamused:...,bored,fine,jealous,jel,jelly,pissed,smh,ugh,uhh,unhappy,weird,whatever
head_shaking_horizontally:no,shake disappointed:awful,blame,dejected,face,fail,losing,sad,unhappy pensive:awful,bored,dejected,died,disappointed,losing,lost,sad,sucks
worried:anxious,butterflies,nerves,nervous,sad,stress,stressed,surprised,worry confused:befuddled,confusing,dunno,frown,hm,meh,not,sad,sorry,sure slight_frown:sad frowning2:sad
persevere:concentrate,concentration,face,focus,headache,persevering confounded:annoyed,confused,cringe,distraught,face,feels,frustrated,mad,sad tired_face:cost,feels,nap,sad,sneeze
weary:crying,fail,feels,hungry,mad,nooo,sad,sleepy,tired,unhappy pleading_face:begging,big,eyes,mercy,not,please,pretty,puppy,sad,why cry:awful,feels,miss,sad,tear,triste,unhappy
sob:bawling,cry,crying,face,loudly,sad,tear,tears,unhappy triumph:anger,angry,face,feels,fume,fuming,furious,fury,mad,nose,steam,unhappy,won
angry:anger,blame,feels,frustrated,mad,maddening,rage,shade,unhappy,upset rage:anger,angry,enraged,feels,mad,maddening,red,shade,unhappy,upset
face_with_symbols_over_mouth:censor,cursing,cussing,mad,pissed,swearing exploding_head:blown,explode,mind,mindblown,no,shocked,way
flushed:amazed,awkward,crazy,dazed,dead,disbelief,embarrassed,geez,heat,hot,impressed,jeez,what,wow hot_face:dying,feverish,heat,panting,red-faced,stroke,sweating,tongue
cold_face:blue,blue-faced,freezing,frostbite,icicles,subzero,teeth face_in_clouds:absentminded,fog,head
scream:epic,face,fear,fearful,munch,scared,screamer,screaming,shocked,surprised,woah fearful:afraid,anxious,blame,scared,worried
cold_sweat:anxious,blue,eek,face,mouth,nervous,open,rushed,scared,yikes disappointed_relieved:anxious,call,close,complicated,face,not,sad,sweat,time,whew
sweat:close,cold,downcast,face,feels,headache,nervous,sad,scared,yikes hugging:hands,open,smiling thinking:chin,consider,hmm,ponder,pondering,wondering
face_with_peeking_eye:captivated,embarrass,hide,hiding,peep,scared,shy,stare face_with_hand_over_mouth:giggle,giggling,oops,realization,secret,shock,sudden,surprise,whoops
face_with_open_eyes_and_hand_over_mouth:amazement,awe,disbelief,embarrass,gasp,omg,quiet,scared,shock,surprise saluting_face:good,luck,ma’am,ok,respect,salute,sir,troops,yes
shushing_face:quiet,shh melting_face:disappear,dissolve,embarrassed,haha,heat,hot,liquid,lol,sarcasm,sarcastic lying_face:lie,pinocchio
no_mouth:awkward,blank,expressionless,face,mouthless,mute,quiet,secret,silence,silent,speechless
dotted_line_face:depressed,disappear,hidden,hide,introvert,invisible,meh,whatever,wtv
neutral_face:awkward,blank,deadpan,expressionless,fine,jealous,meh,oh,shade,straight,unamused,unhappy,unimpressed,whatever
face_with_diagonal_mouth:confused,confusion,disappointed,doubt,doubtful,frustrated,frustration,meh,skeptical,unsure,whatever,wtv
expressionless:awkward,dead,face,fine,inexpressive,jealous,meh,not,oh,omg,straight,uh,unhappy,unimpressed,whatever
shaking_face:crazy,daze,earthquake,omg,panic,shock,surprise,vibrate,whoa,wow grimacing:awk,awkward,dentist,face,grimace,grinning,smile,smiling
rolling_eyes:eyeroll,shade,ugh,whatever hushed:epic,omg,stunned,surprised,whoa,woah frowning:caught,face,guard,mouth,open,scared,scary,surprise,what,wow
anguished:face,forgot,scared,scary,stressed,surprise,unhappy,what,wow open_mouth:believe,face,forgot,omg,shocked,surprised,sympathy,unbelievable,unreal,whoa,wow,you
astonished:cost,face,no,omg,shocked,totally,way yawning_face:bedtime,bored,goodnight,nap,night,sleep,sleepy,tired,whatever,zzz
face_with_bags_under_eyes:bored,exhausted,fatigued,late,sleepy,tired,weary distorted_face:anxiety,bloated,panic,shocked,surprised,vulnerable
sleeping:bed,bedtime,good,goodnight,nap,night,tired,whatever,yawn,zzz sleepy:crying,good,night,sad,sleeping,tired
face_exhaling:blow,blowing,exhale,exhausted,gasp,groan,relief,sigh,smiley,smoke,whisper,whistle dizzy_face:crossed-out,dead,eyes,feels,knocked,out,sick,tired
face_with_spiral_eyes:confused,dizzy,hypnotized,omg,smiley,trouble,whoa,woah,woozy zipper_mouth:keep,quiet,secret,shut,zipper-mouth
woozy_face:dizzy,drunk,eyes,intoxicated,mouth,tipsy,uneven,wavy nauseated_face:gross,nasty,vomit face_vomiting:barf,ew,gross,puke,sick,spew,throw,up
sneezing_face:fever,flu,gesundheit,sick mask:cold,dentist,dermatologist,doctor,dr,face,germs,medical,medicine,sick thermometer_face:ill,sick
head_bandage:head-bandage,hurt,injury,ouch money_mouth:money-mouth,paid cowboy:cowgirl smiling_imp:demon,devil,evil,face,fairy,fairytale,fantasy,horns,purple,shade,smile,tale
imp:angry,demon,devil,evil,face,fairy,fairytale,fantasy,horns,mischievous,purple,shade,tale japanese_ogre:creature,devil,face,fairy,fairytale,fantasy,mask,monster,scary,tale
japanese_goblin:angry,creature,face,fairy,fairytale,fantasy,mask,mean,monster,tale poop:bs,comic,doo,dung,face,fml,monster,smelly,smh,stink,stinks,stinky,turd
ghost:boo,creature,excited,face,fairy,fairytale,fantasy,halloween,haunting,monster,scary,silly,tale skull:body,dead,death,face,fairy,fairytale,i’m,lmao,monster,tale,yolo
skull_crossbones:dead,death,face,monster alien:creature,extraterrestrial,face,fairy,fairytale,fantasy,monster,space,tale,ufo
space_invader:creature,extraterrestrial,face,fairy,fairytale,fantasy,game,gamer,games,pixelated,tale,ufo robot:monster jack_o_lantern:celebration,halloween,jack-o-lantern,pumpkin
smiley_cat:animal,face,mouth,open,smiling smile_cat:animal,eye,eyes,face,grin,grinning,smiling joy_cat:animal,face,laugh,laughing,lol,tear,tears
heart_eyes_cat:animal,face,heart-eyes,love,smile,smiling smirk_cat:animal,face,ironic,smile,wry kissing_cat:animal,closed,eye,eyes,face scream_cat:animal,face,oh,surprised
crying_cat_face:animal,sad,tear pouting_cat:animal,face handshake:agreement,deal,meeting heart_hands:<3,love,you palms_up_together:cupped,dua,hands,pray,prayer,wish
open_hands:hug,jazz,swerve raised_hands:celebration,gesture,hooray,praise
clap:applause,approval,awesome,congrats,congratulations,excited,good,great,hand,homie,job,nice,prayed,well,yay thumbsup:good,hand,like,yes thumbsdown:bad,dislike,good,hand,no,nope
punch:absolutely,agree,boom,bro,bruh,bump,clenched,correct,hand,knuckle,pound,rock,ttyl fist:clenched,hand,punch,solidarity left_facing_fist:left-facing,leftwards
right_facing_fist:right-facing,rightwards leftwards_pushing_hand:block,five,halt,high,hold,pause,refuse,slap,stop,wait
rightwards_pushing_hand:block,five,halt,high,hold,pause,refuse,slap,stop,wait fingers_crossed:luck v:peace
hand_with_index_finger_and_thumb_crossed:<3,expensive,heart,love,money,snap love_you_gesture:fingers,hand,ily,love-you,three metal:finger,hand,rock-on
ok_hand:awesome,bet,dope,fleek,fosho,got,gotcha,legit,okay,pinch,rad,sure,sweet,three pinched_fingers:gesture,hand,hold,huh,interrogation,patience,relax,sarcastic,ugh,what,zip
pinching_hand:amount,bit,fingers,little,small,sort palm_down_hand:dismiss,drop,dropped,pick,shoo,up palm_up_hand:beckon,catch,come,hold,know,lift,me,offer,tell
point_left:backhand,finger,hand,index,pointing point_right:backhand,finger,hand,index,pointing point_up_2:backhand,finger,hand,index,pointing
point_down:backhand,finger,hand,index,pointing point_up:finger,hand,index,pointing,this raised_hand:5,five,high,stop raised_back_of_hand:backhand hand_splayed:stop vulcan:hands
wave:bye,cya,g2g,greetings,gtg,hello,hey,hi,later,outtie,ttfn,ttyl,yo,you call_me:hang,loose,shaka leftwards_hand:handshake,hold,reach,shake
rightwards_hand:handshake,hold,reach,shake muscle:arm,beast,bench,bodybuilder,bro,curls,gains,gym,jacked,press,ripped,strong,weightlift mechanical_arm:accessibility,prosthetic
writing_hand:write pray:appreciate,ask,beg,blessed,bow,cmon,five,gesture,high,please,thanks,thx index_pointing_at_the_viewer:finger,hand,poke,you foot:ankle,feet,kick,stomp
leg:bent,foot,kick,knee,limb mechanical_leg:accessibility,prosthetic lipstick:cosmetics,date,makeup kiss:dating,emotion,heart,kissing,lips,romance,sexy
lips:beauty,body,kiss,kissing,lipstick biting_lip:anxious,bite,fear,flirt,flirting,kiss,lipstick,nervous,sexy,uncomfortable,worried,worry tooth:dentist,pearly,teeth,white
tongue:body,lick,slurp ear:body,ears,hear,hearing,listen,listening,sound ear_with_hearing_aid:accessibility,hard nose:body,noses,nosey,odor,smell,smells
fingerprint:clue,crime,detective,forensics,identity,mystery,safety,trace footprints:barefoot,clothing,omw,walk eye:1,body,one eyes:body,face,googly,look,looking,omg,peep,see,seeing
anatomical_heart:beat,cardiology,heartbeat,organ,pulse,real,red lungs:breath,breathe,exhalation,inhalation,organ,respiration brain:intelligent,smart speaking_head:face
bust_in_silhouette:mysterious,shadow busts_in_silhouette:bff,everyone,friend,friends,people people_hugging:comfort,embrace,farewell,friendship,goodbye,hello,love,thanks
baby:babies,children,goo,infant,newborn,pregnant,young child:bright-eyed,grandchild,kid,young,younger girl:bright-eyed,child,daughter,granddaughter,kid,virgo,young,younger,zodiac
boy:bright-eyed,child,grandson,kid,son,young,younger woman:adult,lady man:adult,bro blond_haired_person:blond-haired,human blond_haired_woman:blond-haired,blonde
blond_haired_man:blond-haired bearded_person:whiskers woman_beard:bearded,whiskers man_beard:bearded,whiskers older_adult:elderly,grandparent,wise
older_woman:adult,elderly,grandmother,granny,lady,wise older_man:adult,bald,elderly,gramps,grandfather,grandpa,wise man_with_chinese_cap:hat,person,skullcap
woman_with_headscarf:bandana,hijab,kerchief,mantilla,tichel police_officer:apprehend,arrest,citation,law,over,pulled,undercover
woman_police_officer:apprehend,arrest,citation,cop,law,over,pulled,undercover man_police_officer:apprehend,arrest,citation,cop,law,over,pulled,undercover
construction_worker:build,fix,hardhat,hat,man,person,rebuild,remodel,repair woman_construction_worker:build,fix,hardhat,hat,rebuild,remodel,repair
man_construction_worker:build,fix,hardhat,hat,rebuild,remodel,repair guard:buckingham,helmet,london,palace woman_guard:buckingham,helmet,london,palace
man_guard:buckingham,helmet,london,palace health_worker:doctor,healthcare,nurse,therapist woman_health_worker:doctor,healthcare,nurse,therapist
man_health_worker:doctor,healthcare,nurse,therapist farmer:gardener,rancher woman_farmer:gardener,rancher man_farmer:gardener,rancher cook:chef woman_cook:chef man_cook:chef
student:graduate woman_student:graduate man_student:graduate singer:actor,entertainer,rock,rockstar,star woman_singer:actor,entertainer,rock,rockstar,star
man_singer:actor,entertainer,rock,rockstar,star teacher:instructor,lecturer,professor woman_teacher:instructor,lecturer,professor man_teacher:instructor,lecturer,professor
factory_worker:assembly,industrial woman_factory_worker:assembly,industrial man_factory_worker:assembly,industrial technologist:coder,computer,developer,inventor,software
woman_technologist:coder,computer,developer,inventor,software man_technologist:coder,computer,developer,inventor,software office_worker:architect,business,manager,white-collar
woman_office_worker:architect,business,manager,white-collar man_office_worker:architect,business,manager,white-collar mechanic:electrician,plumber,tradesperson
woman_mechanic:electrician,plumber,tradesperson man_mechanic:electrician,plumber,tradesperson scientist:biologist,chemist,engineer,mathematician,physicist
woman_scientist:biologist,chemist,engineer,mathematician,physicist man_scientist:biologist,chemist,engineer,mathematician,physicist artist:palette woman_artist:palette
man_artist:palette firefighter:firetruck woman_firefighter:firetruck man_firefighter:firetruck pilot:plane woman_pilot:plane man_pilot:plane astronaut:rocket,space
woman_astronaut:rocket,space man_astronaut:rocket,space judge:justice,law,scales woman_judge:justice,law,scales man_judge:justice,law,scales person_with_veil:wedding
woman_with_veil:wedding man_with_veil:wedding person_in_tuxedo:formal,wedding woman_in_tuxedo:formal,wedding man_in_tuxedo:formal,groom,wedding
person_with_crown:monarch,noble,regal,royal,royalty princess:crown,fairy,fairytale,fantasy,queen,royal,royalty,tale prince:crown,fairy,fairytale,fantasy,king,royal,royalty,tale
superhero:good,superpower woman_superhero:good,heroine,superpower man_superhero:good,superpower supervillain:bad,criminal,evil,superpower
woman_supervillain:bad,criminal,evil,superpower man_supervillain:bad,criminal,evil,superpower ninja:assassin,fight,fighter,hidden,person,secret,skills,sly,soldier,stealth,war
mx_claus:celebration,christmas,fairy,fantasy,holiday,merry,santa,tale,xmas mrs_claus:celebration,fairy,fantasy,holiday,merry,santa,tale,xmas
santa:celebration,christmas,fairy,fantasy,father,holiday,merry,tale,xmas mage:fantasy,magic,play,sorcerer,sorceress,sorcery,spell,summon,witch,wizard
woman_mage:fantasy,magic,play,sorcerer,sorceress,sorcery,spell,summon,witch,wizard man_mage:fantasy,magic,play,sorcerer,sorceress,sorcery,spell,summon,witch,wizard
elf:elves,enchantment,fantasy,folklore,magic,magical,myth woman_elf:elves,enchantment,fantasy,folklore,magic,magical,myth
man_elf:elves,enchantment,fantasy,folklore,magic,magical,myth troll:fairy,fantasy,monster,tale,trolling vampire:blood,dracula,fangs,halloween,scary,supernatural,teeth,undead
woman_vampire:blood,fangs,halloween,scary,supernatural,teeth,undead man_vampire:blood,fangs,halloween,scary,supernatural,teeth,undead
zombie:apocalypse,dead,halloween,horror,scary,undead,walking woman_zombie:apocalypse,dead,halloween,horror,scary,undead,walking
man_zombie:apocalypse,dead,halloween,horror,scary,undead,walking genie:djinn,fantasy,jinn,lamp,myth,rub,wishes woman_genie:djinn,fantasy,jinn,lamp,myth,rub,wishes
man_genie:djinn,fantasy,jinn,lamp,myth,rub,wishes merperson:creature,fairytale,folklore,ocean,sea,siren,trident mermaid:creature,fairytale,folklore,merwoman,ocean,sea,siren,trident
merman:creature,fairytale,folklore,neptune,ocean,poseidon,sea,siren,trident,triton fairy:fairytale,fantasy,myth,person,pixie,tale,wings
woman_fairy:fairytale,fantasy,myth,person,pixie,tale,titania,wings man_fairy:fairytale,fantasy,myth,oberon,person,pixie,puck,tale,wings
angel:church,face,fairy,fairytale,fantasy,tale pregnant_person:belly,bloated,full,overeat,stuffed pregnant_man:belly,bloated,full,overeat
breast_feeding:baby,breast-feeding,mom,mother,nursing,woman person_feeding_baby:nanny,newborn,nursing,parent woman_feeding_baby:mom,mother,nanny,newborn,nursing
man_feeding_baby:dad,father,nanny,newborn,nursing person_bowing:apology,ask,beg,favor,forgive,gesture,meditate,meditation,pity,regret,sorry
woman_bowing:apology,ask,beg,favor,forgive,gesture,meditate,meditation,pity,regret,sorry man_bowing:apology,ask,beg,favor,forgive,gesture,meditate,meditation,pity,regret,sorry
person_tipping_hand:fetch,flick,flip,gossip,sarcasm,sarcastic,sassy,seriously,whatever woman_tipping_hand:fetch,flick,flip,gossip,sarcasm,sarcastic,sassy,seriously,whatever
man_tipping_hand:fetch,flick,flip,gossip,sarcasm,sarcastic,sassy,seriously,whatever person_gesturing_no:forbidden,gesture,hand,not,prohibit
woman_gesturing_no:forbidden,gesture,hand,not,prohibit man_gesturing_no:forbidden,gesture,hand,not,prohibit person_gesturing_ok:exercise,gesture,hand,omg
woman_gesturing_ok:exercise,gesture,hand,omg man_gesturing_ok:exercise,gesture,hand,omg person_raising_hand:gesture,here,know,me,pick,question,raise
woman_raising_hand:gesture,here,know,me,pick,question,raise man_raising_hand:gesture,here,know,me,pick,question,raise deaf_person:accessibility,ear,gesture,hear
deaf_woman:accessibility,ear,gesture,hear deaf_man:accessibility,ear,gesture,hear person_facepalming:again,bewilder,disbelief,exasperation,no,not,oh,omg,shock,smh
woman_facepalming:again,bewilder,disbelief,exasperation,no,not,oh,omg,shock,smh man_facepalming:again,bewilder,disbelief,exasperation,no,not,oh,omg,shock,smh
person_shrugging:doubt,dunno,guess,idk,ignorance,indifference,knows,maybe,whatever,who woman_shrugging:doubt,dunno,guess,idk,ignorance,indifference,knows,maybe,whatever,who
man_shrugging:doubt,dunno,guess,idk,ignorance,indifference,knows,maybe,whatever,who person_pouting:disappointed,downtrodden,frown,grimace,scowl,sulk,upset,whine
woman_pouting:disappointed,downtrodden,frown,grimace,scowl,sulk,upset,whine man_pouting:disappointed,downtrodden,frown,grimace,scowl,sulk,upset,whine
person_frowning:annoyed,disappointed,disgruntled,disturbed,frustrated,gesture,irritated,upset
woman_frowning:annoyed,disappointed,disgruntled,disturbed,frustrated,gesture,irritated,upset
man_frowning:annoyed,disappointed,disgruntled,disturbed,frustrated,gesture,irritated,upset person_getting_haircut:barber,beauty,chop,cosmetology,groom,parlor,shears,style
woman_getting_haircut:barber,beauty,chop,cosmetology,groom,parlor,person,shears,style man_getting_haircut:barber,beauty,chop,cosmetology,groom,parlor,person,shears,style
person_getting_massage:face,headache,relax,relaxing,salon,soothe,spa,tension,therapy,treatment
woman_getting_face_massage:headache,relax,relaxing,salon,soothe,spa,tension,therapy,treatment
man_getting_face_massage:headache,relax,relaxing,salon,soothe,spa,tension,therapy,treatment person_in_steamy_room:day,luxurious,pamper,relax,sauna,spa,steambath,unwind
woman_in_steamy_room:day,luxurious,pamper,relax,sauna,spa,steambath,unwind man_in_steamy_room:day,luxurious,pamper,relax,sauna,spa,steambath,unwind
nail_care:bored,cosmetics,done,makeup,manicure,whatever selfie:camera,phone dancer:elegant,festive,flair,flamenco,groove,let’s,salsa,tango
man_dancing:elegant,festive,flair,flamenco,groove,let’s,salsa,tango people_with_bunny_ears_partying:bestie,bff,counterpart,double,identical,pair,soulmate,twin,twinsies
women_with_bunny_ears_partying:bestie,bff,counterpart,dancer,double,identical,pair,people,soulmate,twin,twinsies
men_with_bunny_ears_partying:bestie,bff,counterpart,dancer,double,identical,pair,people,soulmate,twin,twinsies levitate:person person_in_manual_wheelchair:accessibility
woman_in_manual_wheelchair:accessibility man_in_manual_wheelchair:accessibility person_in_motorized_wheelchair:accessibility woman_in_motorized_wheelchair:accessibility
man_in_motorized_wheelchair:accessibility person_walking:amble,gait,hike,man,pace,pedestrian,stride,stroll woman_walking:amble,gait,hike,pace,pedestrian,stride,stroll
man_walking:amble,gait,hike,pace,pedestrian,stride,stroll person_with_probing_cane:accessibility,blind,white woman_with_probing_cane:accessibility,blind,white
man_with_probing_cane:accessibility,blind,white person_kneeling:knees woman_kneeling:knees man_kneeling:knees person_running:fast,hurry,marathon,move,quick,race,racing,rush,speed
woman_running:fast,hurry,marathon,move,quick,race,racing,rush,speed man_running:fast,hurry,marathon,move,quick,race,racing,rush,speed
people_holding_hands:bae,bestie,bff,couple,dating,flirt,friends,twins couple:bae,bestie,bff,dating,flirt,friends,hand,hold,man,twins,woman
two_women_holding_hands:bae,bestie,bff,couple,dating,flirt,friends,girls,sisters,twins two_men_holding_hands:bae,bestie,bff,boys,brothers,couple,dating,flirt,friends,twins
couple_with_heart:anniversary,babe,bae,dating,kiss,love,person,relationship,romance,together,you
couplekiss:anniversary,babe,bae,date,dating,heart,love,mwah,person,romance,together,xoxo family:child knot:cord,rope,tangled,tie,twine,twist yarn:ball,crochet,knit
thread:needle,sewing,spool,string sewing_needle:embroidery,stitches,sutures,tailoring,thread coat:brr,bundle,cold,jacket,up
lab_coat:clothes,doctor,dr,experiment,jacket,scientist,white safety_vest:emergency womans_clothes:blouse,clothing,collar,dress,dressed,lady,shirt,shopping,woman’s
shirt:blue,casual,clothes,clothing,collar,dressed,shopping,t-shirt,weekend jeans:blue,casual,clothes,clothing,denim,dressed,pants,shopping,trousers,weekend
briefs:bathing,one-piece,suit,swimsuit,underwear shorts:bathing,pants,suit,swimsuit,underwear necktie:clothing,employed,serious,shirt dress:clothes,clothing,dressed,fancy,shopping
bikini:bathing,beach,clothing,pool,suit,swim one_piece_swimsuit:bathing,one-piece kimono:clothing,comfortable sari:clothing,dress thong_sandal:beach,flip,flop,sandals,shoe,zōri
womans_flat_shoe:ballet,comfy,slip-on,slipper high_heel:clothes,clothing,dress,fashion,heels,high-heeled,shoe,shoes,shopping,stiletto,woman sandal:clothing,shoe,woman’s
boot:clothes,clothing,dress,shoe,shoes,shopping,woman’s mans_shoe:brown,clothes,clothing,feet,foot,kick,man’s,shoes,shopping
athletic_shoe:clothes,clothing,fast,kick,shoes,shopping,sneaker,tennis hiking_boot:backpacking,brown,camping,outdoors,shoe socks:stocking gloves:hand scarf:bundle,cold,neck,up
tophat:clothes,clothing,fancy,formal,magic billed_cap:baseball,bent,dad,hat womans_hat:clothes,clothing,garden,hats,party,woman’s
mortar_board:cap,celebration,clothing,education,graduation,hat,scholar helmet_with_cross:aid,face,hat,rescue,worker’s military_helmet:army,soldier,war,warrior
crown:clothing,family,king,medieval,queen,royal,royalty,win ring:diamond,engaged,engagement,married,romance,shiny,sparkling,wedding pouch:clothes,clothing,dress,handbag,purse
purse:clothes,clothing,coin,dress,fancy,handbag,shopping handbag:clothes,clothing,dress,lady,purse,shopping briefcase:office
school_satchel:backpacking,bag,bookbag,education,rucksack luggage:bag,packing,roller,suitcase,travel eyeglasses:clothing,eyewear dark_sunglasses:eye,eyewear
goggles:dive,eye,protection,scuba,swimming,welding closed_umbrella:clothing,rain dog:adorbs,animal,pet,puppies,puppy cat:animal,kitten,kitty,pet mouse:animal
hamster:animal,face,pet rabbit:animal,bunny,pet fox:animal bear:animal,face,grizzly,growl,honey panda_face:animal,bamboo polar_bear:animal,arctic,white
koala:animal,australia,bear,down,face,marsupial,under tiger:animal,big,cat,predator lion_face:alpha,animal,leo,mane,order,rawr,roar,safari,strong,zodiac cow:animal,farm,milk,moo
pig:animal,bacon,farm,pork pig_nose:animal,face,farm,smell,snout frog:animal,face monkey_face:animal,banana
see_no_evil:embarrassed,face,forbidden,forgot,gesture,hide,monkey,omg,prohibited,scared,secret,smh,watch
hear_no_evil:animal,ears,face,forbidden,gesture,listen,monkey,not,prohibited,secret,shh,tmi
speak_no_evil:animal,face,forbidden,gesture,monkey,not,oops,prohibited,quiet,secret,stealth monkey:animal,banana chicken:animal,bird,ornithology
penguin:animal,antarctica,bird,ornithology bird:animal,ornithology baby_chick:animal,bird,ornithology hatching_chick:animal,baby,bird,egg
hatched_chick:animal,baby,bird,front-facing,newborn,ornithology goose:animal,bird,duck,flock,fowl,gaggle,gander,geese,honk,ornithology,silly duck:animal,bird,ornithology
black_bird:animal,beak,caw,corvid,crow,ornithology,raven,rook eagle:animal,bird,ornithology owl:animal,bird,ornithology,wise bat:animal,vampire wolf:animal,face boar:animal,pig
horse:animal,dressage,equine,farm,horses moose:alces,animal,antlers,elk,mammal bee:animal,bumblebee,insect,nature,spring worm:animal,annelid,earthworm,parasite
bug:animal,garden,insect butterfly:insect,pretty snail:animal,escargot,garden,nature,slug lady_beetle:animal,garden,insect,ladybird,ladybug,nature ant:animal,garden,insect
fly:animal,disease,insect,maggot,pest,rotting beetle:animal,bug,insect cockroach:animal,insect,pest mosquito:bite,disease,fever,insect,malaria,pest,virus
cricket:animal,bug,grasshopper,insect,orthoptera spider:animal,insect scorpion:scorpius,zodiac turtle:animal,terrapin,tortoise snake:animal,bearer,ophiuchus,serpent,zodiac
lizard:animal,reptile t_rex:dinosaur,t-rex,tyrannosaurus sauropod:brachiosaurus,brontosaurus,dinosaur,diplodocus octopus:animal,creature,ocean squid:animal,food,mollusk
jellyfish:animal,aquarium,burn,invertebrate,life,marine,ocean,ouch,plankton,sea,sting,stinger,tentacles shrimp:food,shellfish,small lobster:animal,bisque,claws,seafood
crab:cancer,zodiac blowfish:animal tropical_fish:animal,fishes fish:animal,dinner,fishes,fishing,pisces,zodiac dolphin:animal,beach,flipper,ocean
whale:animal,beach,face,ocean,spouting whale2:animal,beach,ocean orca:marine,ocean,whale shark:animal,fish seal:animal,lion,ocean crocodile:animal,zoo
tiger2:animal,big,cat,predator,zoo leopard:animal,big,cat,predator,zoo zebra:animal,stripe gorilla:animal orangutan:animal,ape,monkey
hairy_creature:bigfoot,cryptid,forest,giant,sasquatch,woodwose,yeti mammoth:animal,extinction,large,tusk,wooly elephant:animal hippopotamus:animal rhino:animal
dromedary_camel:animal,desert,hump,one camel:animal,bactrian,desert,hump,two,two-hump giraffe:animal,spots kangaroo:animal,joey,jump,marsupial bison:animal,buffalo,herd,wisent
water_buffalo:animal,zoo ox:animal,animals,bull,farm,taurus,zodiac cow2:animal,animals,farm,milk,moo donkey:animal,ass,burro,hinny,mammal,mule,stubborn
racehorse:animal,equestrian,farm,racing pig2:animal,bacon,farm,pork,sow ram:animal,aries,horns,male,sheep,zodiac,zoo sheep:animal,baa,farm,female,fluffy,lamb,wool
llama:alpaca,animal,guanaco,vicuña,wool goat:animal,capricorn,farm,milk,zodiac deer:animal dog2:animal,animals,dogs,pet poodle:animal,dog,fluffy
guide_dog:accessibility,animal,blind service_dog:accessibility,animal,assistance cat2:animal,animals,cats,kitten,pet black_cat:animal,feline,halloween,meow,unlucky
feather:bird,flight,light,plumage wing:angelic,ascend,aviation,bird,fly,flying,heavenly,mythology,soar rooster:animal,bird,ornithology turkey:bird,gobble,thanksgiving
dodo:animal,bird,extinction,large,ornithology peacock:animal,bird,colorful,ornithology,ostentatious,peahen,pretty,proud parrot:animal,bird,ornithology,pirate,talk
swan:animal,bird,cygnet,duckling,ornithology,ugly flamingo:animal,bird,flamboyant,ornithology,tropical dove:bird,fly,ornithology rabbit2:animal,bunny,pet raccoon:animal,curious,sly
skunk:animal,stink badger:animal,honey,pester beaver:animal,dam,teeth otter:animal,fishing,playful sloth:lazy,slow mouse2:animal,animals rat:animal chipmunk:animal,squirrel
hedgehog:animal,spiny feet:paws dragon:animal,fairy,fairytale,knights,tale dragon_face:animal,fairy,fairytale,tale
phoenix:ascend,ascension,emerge,fantasy,firebird,glory,immortal,rebirth,reincarnation,reinvent,renewal,revival,revive,rise,transform cactus:desert,drought,nature,plant
christmas_tree:celebration evergreen_tree:christmas,forest,pine deciduous_tree:forest,green,habitat,shedding palm_tree:beach,plant,tropical
leafless_tree:bare,barren,branches,dead,drought,trunk,winter,wood wood:log,lumber,timber seedling:plant,sapling,sprout,young herb:leaf,plant shamrock:irish,plant
four_leaf_clover:4,four-leaf,irish,lucky,plant bamboo:celebration,decoration,japanese,pine,plant potted_plant:decor,grow,house,nurturing tanabata_tree:banner,celebration,japanese
leaves:blow,flutter,fluttering,leaf,wind fallen_leaf:autumn,falling maple_leaf:falling nest_with_eggs:bird,branch,nesting empty_nest:branch,home,nesting mushroom:fungus,toadstool
brown_mushroom:food,fungi,fungus,nature,pizza,portobello,shiitake,spore,sprout,toppings,truffle,vegetable,vegetarian,veggie shell:animal,beach,conch,sea
coral:change,climate,ocean,reef,sea rock:boulder,heavy,solid,stone,tough landslide:avalanche,danger,disaster,earthquake,mountain,mudslide,rocks ear_of_rice:grain,grains,plant
bouquet:anniversary,birthday,date,flower,love,plant,romance tulip:blossom,flower,growth,plant rose:beauty,elegant,flower,love,plant,red,valentine wilted_rose:dying
hyacinth:bloom,bluebonnet,flower,indigo,lavender,lilac,lupine,plant,purple,shrub,snapdragon,spring,violet lotus:beauty,buddhism,calm,flower,hinduism,peace,purity,serenity
hibiscus:flower,plant cherry_blossom:flower,plant,spring,springtime blossom:buttercup,dandelion,flower,plant sunflower:outdoors,plant
sun_with_face:beach,bright,day,heat,shine,sunny,sunshine,weather full_moon_with_face:bright first_quarter_moon_with_face:space last_quarter_moon_with_face:dreams
new_moon_with_face:space full_moon:space waning_gibbous_moon:space last_quarter_moon:space waning_crescent_moon:space new_moon:dark,space waxing_crescent_moon:dreams,space
first_quarter_moon:space waxing_gibbous_moon:space crescent_moon:ramadan,space earth_americas:globe,showing,world earth_africa:europe,europe-africa,globe,showing,world
earth_asia:asia-australia,australia,globe,showing,world ringed_planet:saturn,saturnine dizzy:comic,shining,shooting,star,stars star:astronomy,medium,stars,white
star2:glittery,night,shining,sparkle sparkles:*,magic,star zap:danger,electric,electricity,lightning,nature,thunder,thunderbolt comet:space boom:bomb,collide,comic,explode
fire:af,burn,hot,lit,litaf,tool fight_cloud:argument,brawl,debate,disagreement,ruckus,wrestle cloud_tornado:weather,whirlwind
rainbow:gay,genderqueer,glbt,glbtq,lesbian,lgbt,lgbtq,lgbtqia,nature,pride,queer,trans,transgender,weather sunny:bright,rays,space,weather white_sun_small_cloud:behind,weather
partly_sunny:behind,cloud,cloudy,weather white_sun_cloud:weather cloud:weather white_sun_rain_cloud:weather cloud_rain:weather thunder_cloud_rain:lightning,thunderstorm
cloud_lightning:weather cloud_snow:cold,weather snowflake:cold,weather snowman2:cold snowman:cold wind_blowing_face:cloud dash:cloud,comic,fart,fast,go,gone,gotta,running,smoke
droplet:cold,comic,nature,sad,sweat,tear,water,weather sweat_drops:comic,drip,droplet,droplets,splashing,squirt,water,wet,work,workout
bubbles:burp,clean,floating,pearl,soap,underwater umbrella:clothing,drop,drops,rain,weather umbrella2:clothing,rain ocean:nature,surf,surfer,surfing fog:cloud,weather
green_apple:fruit apple:diet,food,fruit,health,ripe pear:fruit tangerine:c,citrus,fruit,nectarine,orange,vitamin lemon:citrus,fruit,sour
lime:acidity,citrus,cocktail,fruit,garnish,key,margarita,mojito,refreshing,salsa,sour,tangy,tequila,tropical,zest banana:fruit,potassium watermelon:fruit grapes:dionysus,fruit
strawberry:fruit blueberries:berry,bilberry,blueberry,food,fruit melon:cantaloupe,fruit cherries:berries,cherry,fruit,red peach:fruit mango:food,fruit,tropical
pineapple:colada,fruit,pina,tropical coconut:colada,palm,piña kiwi:food tomato:food,fruit,vegetable eggplant:aubergine,vegetable avocado:food,fruit
pea_pod:beans,beanstalk,edamame,legume,soybean,vegetable,veggie broccoli:cabbage,wild leafy_green:bok,burgers,cabbage,choy,kale,lettuce,salad cucumber:food,pickle,vegetable
bell_pepper:capsicum,food,vegetable corn:crops,farm,maize,maze carrot:food,vegetable olive:food garlic:flavoring onion:flavoring potato:food,vegetable
root_vegetable:beet,food,garden,radish,salad,turnip,vegetarian sweet_potato:food,roasted ginger_root:beer,health,herb,natural,spice
croissant:bread,breakfast,crescent,food,french,roll bagel:bakery,bread,breakfast,schmear bread:carbs,food,grain,loaf,restaurant,toast,wheat french_bread:food
pretzel:convoluted,twisted egg:breakfast,food cooking:breakfast,easy,egg,fry,frying,over,pan,restaurant,side,sunny,up butter:dairy pancakes:breakfast,crêpe,food,hotcake
waffle:breakfast,indecisive,iron bacon:breakfast,food,meat cut_of_meat:chop,lambchop,porkchop,red,steak poultry_leg:bone,chicken,drumstick,hungry,turkey
bone:bones,dog,skeleton,wishbone hotdog:frankfurter,sausage hamburger:eat,fast,food,hungry fries:fast,food pizza:cheese,food,hungry,pepperoni,slice
flatbread:arepa,food,gordita,lavash,naan,pita sandwich:bread stuffed_flatbread:falafel,food,gyro,kebab falafel:chickpea,meatball taco:mexican burrito:mexican,wrap
tamale:food,mexican,pamonha,wrapped salad:food shallow_pan_of_food:casserole fondue:cheese,chocolate,food,melted,pot,ski jar:condiment,container,empty,nothing,sauce,store
spaghetti:food,meatballs,pasta,restaurant ramen:chopsticks,food,noodle,pho,soup stew:soup curry:food sushi:food bento:food dumpling:empanada,gyōza,jiaozi,pierogi,potsticker
oyster:diving,pearl fried_shrimp:prawn,tempura rice_ball:food,japanese rice:food rice_cracker:food fish_cake:food,pastry,restaurant,swirl fortune_cookie:prophecy
moon_cake:autumn,festival,yuèbǐng oden:food,kebab,restaurant,seafood,skewer,stick dango:dessert,japanese,skewer,stick,sweet shaved_ice:dessert,restaurant,sweet
ice_cream:dessert,food,restaurant,sweet icecream:dessert,food,restaurant,serve,soft,sweet pie:apple,filling,fruit,meat,pastry,pumpkin,slice
cupcake:bakery,dessert,sprinkles,sugar,sweet,treat cake:dessert,pastry,slice,sweet birthday:bday,celebration,dessert,happy,pastry,sweet custard:dessert,sweet
lollipop:candy,dessert,food,restaurant,sweet candy:cavities,dessert,halloween,restaurant,sweet,tooth,wrapper chocolate_bar:candy,dessert,halloween,sweet,tooth popcorn:movie
doughnut:breakfast,dessert,donut,food,sweet cookie:chip,chocolate,dessert,sweet chestnut:almond,plant peanuts:food,vegetable beans:food,kidney,legume,small
honey_pot:barrel,bear,food,jar,sweet milk:drink pouring_liquid:accident,drink,empty,glass,oops,spill,water baby_bottle:babies,birth,born,drink,infant,milk,newborn
teapot:brew,drink,food coffee:cafe,caffeine,chai,drink,morning,steaming,tea tea:beverage,cup,drink,handle,oolong,teacup mate:drink beverage_box:juice,straw,sweet
cup_with_straw:drink,juice,malt,soda,soft,water bubble_tea:boba,food,milk,pearl sake:bar,beverage,bottle,cup,drink,restaurant
beer:alcohol,ale,bar,booze,drink,drinking,drinks,octoberfest,oktoberfest,pint,stein,summer beers:alcohol,bar,booze,bottoms,cheers,clink,clinking,drinking,drinks,mugs
champagne_glass:celebrate,drink,glasses wine_glass:alcohol,bar,beverage,booze,club,drink,drinking,drinks,restaurant tumbler_glass:liquor,scotch,shot,whiskey
cocktail:alcohol,bar,booze,club,drink,drinking,drinks,glass,mad,martini,men tropical_drink:alcohol,bar,booze,club,cocktail,drinking,drinks,drunk,mai,party,tai,tropics
champagne:bar,drink ice_cube:cold,iceberg spoon:eat,tableware fork_and_knife:breakfast,breaky,cooking,cutlery,delicious,dinner,eat,feed,food,hungry,lunch,restaurant,yum,yummy
fork_knife_plate:cooking,dinner,eat bowl_with_spoon:breakfast,cereal,congee,oatmeal,porridge takeout_box:chopsticks,delivery,food,oyster,pail chopsticks:hashi,jeotgarak,kuaizi
salt:condiment,flavor,mad,salty,shaker,taste,upset soccer:futbol,sport basketball:hoop,sport football:american,bowl,sport,super baseball:sport softball:glove,sports,underarm
tennis:ball,racquet,sport volleyball:game rugby_football:sport flying_disc:ultimate 8ball:billiard,eight,game,pool yo_yo:fluctuate,toy,yo-yo ping_pong:ball,bat,game,paddle
badminton:birdie,game,racquet,shuttlecock hockey:game,puck,stick field_hockey:ball,game,stick lacrosse:ball,goal,sports,stick boomerang:rebound,repercussion,weapon golf:sport
kite:fly,soar playground_slide:amusement,park,playing,sliding,theme bow_and_arrow:sagittarius,tool,weapon,zodiac fishing_pole_and_fish:entertainment,sport
diving_mask:scuba,snorkeling martial_arts_uniform:judo,taekwondo running_shirt_with_sash:athletics skateboard:skater,wheels roller_skate:blades,skates,sport
sled:luge,sledge,sleigh,snow,toboggan ice_skate:skating curling_stone:game,rock ski:snow,sport skier:snow snowboarder:ski,sport parachute:hang-glide,parasail,skydive
person_lifting_weights:barbell,bodybuilder,deadlift,powerlifting,workout people_wrestling:combat,duel,grapple,ring,tournament
women_wrestling:combat,duel,grapple,ring,tournament,wrestle men_wrestling:combat,duel,grapple,ring,tournament,wrestle
person_doing_cartwheel:active,cartwheeling,excited,flip,gymnastics,happy,somersault woman_cartwheeling:active,excited,flip,gymnastics,happy,somersault
man_cartwheeling:active,excited,flip,gymnastics,happy,somersault person_bouncing_ball:athletic,championship,dribble,net,throw person_fencing:sword
person_playing_handball:athletics,catch,chuck,hurl,lob,pitch,sport,throw,toss woman_playing_handball:athletics,catch,chuck,hurl,lob,pitch,sport,throw,toss
man_playing_handball:athletics,catch,chuck,hurl,lob,pitch,sport,throw,toss person_golfing:ball,birdie,caddy,driving,green,pga,putt,range,tee
horse_racing:jockey,racehorse,riding,sport person_in_lotus_position:cross,legged,legs,meditation,peace,relax,serenity,yoga,yogi,zen
woman_in_lotus_position:cross,legged,legs,meditation,peace,relax,serenity,yoga,yogi,zen man_in_lotus_position:cross,legged,legs,meditation,peace,relax,serenity,yoga,yogi,zen
person_surfing:beach,ocean,sport,swell,waves woman_surfing:beach,ocean,person,sport,surfer,swell,waves man_surfing:beach,ocean,sport,surfer,swell,waves
person_swimming:freestyle,sport,triathlon woman_swimming:freestyle,sport,swimmer,triathlon man_swimming:freestyle,sport,swimmer,triathlon person_playing_water_polo:sport,swimming
woman_playing_water_polo:sport,swimming man_playing_water_polo:sport,swimming person_rowing_boat:canoe,cruise,fishing,lake,oar,paddle,raft,river
woman_rowing_boat:canoe,cruise,fishing,lake,oar,paddle,raft,river,rowboat man_rowing_boat:canoe,cruise,fishing,lake,oar,paddle,raft,river,rowboat
person_climbing:climber,mountain,rock,scale,up woman_climbing:climber,mountain,rock,scale,up man_climbing:climber,mountain,rock,scale,up
person_mountain_biking:bicycle,bike,cycle,riding,sport woman_mountain_biking:bicycle,bicyclist,bike,cycle,cyclist,riding,sport
man_mountain_biking:bicycle,bicyclist,bike,cycle,cyclist,riding,sport person_biking:bicycle,bike,cycle,riding,sport woman_biking:bicycle,bicyclist,bike,cycle,cyclist,riding,sport
man_biking:bicycle,bicyclist,bike,cycle,cyclist,riding,sport trophy:champion,champs,prize,slay,sport,victory,win,winning first_place:1st,gold second_place:2nd,silver
third_place:3rd,bronze medal:award,gold,winner military_medal:award,celebration rosette:plant reminder_ribbon:celebration ticket:admission,stub
person_juggling:act,balance,balancing,handle,manage,multitask,skill woman_juggling:act,balance,balancing,handle,juggle,manage,multitask,skill
man_juggling:act,balance,balancing,handle,juggle,manage,multitask,skill performing_arts:actor,actress,entertainment,mask,theater,theatre,thespian ballet_shoes:dance
art:artist,artsy,arty,colorful,creative,entertainment,museum,painter,painting,palette splatter:drip,holi,ink,liquid,mess,paint,spill,stain clapper:action,movie
microphone:karaoke,music,sing,sound headphones:earbud,sound musical_score:note musical_keyboard:instrument,piano
maracas:cha,dance,instrument,music,party,percussion,rattle,shake,shaker drum:music long_drum:beat,conga,instrument,rhythm saxophone:instrument,music trumpet:instrument,music
trombone:brass,instrument,jazz,music,sad,slide accordion:box,concertina,instrument,music,squeeze,squeezebox guitar:instrument,music,strat banjo:music,stringed
harp:cupid,instrument,love,music,orchestra violin:instrument,music flute:band,fife,flautist,instrument,marching,music,orchestra,piccolo,pipe,recorder,woodwind
game_die:dice,entertainment chess_pawn:dupe,expendable dart:bull,bullseye,entertainment,game,target bowling:ball,game,sport,strike video_game:controller,entertainment
slot_machine:casino,gamble,gambling,game,slots jigsaw:clue,interlocking red_car:driving,vehicle taxi:cab,cabbie,car,drive,vehicle,yellow
blue_car:drive,recreational,sport,sportutility,utility,vehicle pickup_truck:automobile,car,flatbed,pick-up,transportation minibus:drive,van,vehicle bus:school,vehicle
trolleybus:tram race_car:zoom police_car:5–0,cops,patrol ambulance:emergency,vehicle fire_engine:truck truck:car,delivery,drive,vehicle
articulated_lorry:car,drive,move,semi,truck,vehicle tractor:vehicle probing_cane:accessibility,blind,white manual_wheelchair:accessibility motorized_wheelchair:accessibility
crutch:aid,cane,disability,help,hurt,injured,mobility,stick bike:class,cycling,cyclist,gang,ride,spin,spinning auto_rickshaw:tuk wheel:car,circle,tire,turn,vehicle
rotating_light:alarm,alert,beacon,car,emergency,police,revolving,siren oncoming_bus:cars oncoming_automobile:car,cars,drove,vehicle oncoming_taxi:cab,cabbie,cars,drove,hail,yellow
aerial_tramway:cable,car,gondola,ropeway mountain_cableway:gondola,lift,ski railway_car:electric,train,tram,travel,trolleybus train:bus,trolley,trolleybus mountain_railway:car,trip
monorail:vehicle bullettrain_side:high-speed,railway,shinkansen,speed bullettrain_front:high-speed,nose,railway,shinkansen,speed,travel light_rail:arrived,monorail,railway
steam_locomotive:caboose,engine,railway,train,trains,travel train2:arrived,choo,railway metro:subway,travel tram:trolleybus station:railway,train
airplane:aeroplane,fly,flying,jet,travel airplane_departure:aeroplane,check-in,departures airplane_arriving:aeroplane,arrival,arrivals,landing airplane_small:aeroplane seat:chair
satellite_orbital:space rocket:launch,rockets,space,travel flying_saucer:aliens,extra,terrestrial,ufo helicopter:roflcopter,travel,vehicle canoe:boat
sailboat:resort,sailing,sea,yacht speedboat:billionaire,lake,luxury,millionaire,summer,travel ferry:boat,passenger ship:boat,passenger,travel
ring_buoy:float,life,lifesaver,preserver,rescue,safety,save,saver,swim anchor:ship,tool hook:catch,crook,curve,ensnare,point,selling fuelpump:diesel,gas,gasoline,station
construction:barrier vertical_traffic_light:drove,intersection,signal,stop,stoplight traffic_light:horizontal,intersection,signal,stop,stoplight moyai:face,statue,stoneface,travel
statue_of_liberty:new,ny,nyc,york european_castle:building japanese_castle:building ferris_wheel:amusement,park,theme roller_coaster:amusement,park,theme
carousel_horse:entertainment beach_umbrella:rain,sun volcano:eruption,mountain,nature mountain_snow:cold,snow-capped mount_fuji:mountain,nature tent:camping
house:building,country,heart,home,ranch,settle,simple,suburban,suburbia,where house_with_garden:building,country,heart,home,ranch,settle,simple,suburban,suburbia,where
house_abandoned:home hut:home,house,roundhouse,shelter,yurt construction_site:crane factory:building office:building,city,cubical,job department_store:building
post_office:building,japanese european_post_office:building hospital:building,doctor,medicine bank:building hotel:building convenience_store:24,building,hours school:building
love_hotel:building wedding:chapel,hitched,nuptials,romance church:bless,chapel,christian,cross,religion mosque:islam,masjid,muslim,religion
synagogue:jew,jewish,judaism,religion,temple kaaba:hajj,islam,muslim,religion,umrah shinto_shrine:religion railway_track:train motorway:highway,road
rice_scene:celebration,ceremony,moon,viewing sunrise:morning,nature sunrise_over_mountains:morning stars:falling,night,space sparkler:boom,celebration,fireworks
fireworks:boom,celebration,entertainment,yolo city_sunset:building,dusk city_dusk:at,building,cityscape,evening,landscape,sun,sunset milky_way:space watch:clock,time
mobile_phone:cell,communication,telephone calling:arrow,build,cell,communication,mobile,phone,receive,telephone computer:laptop,office,pc,personal keyboard:computer desktop:monitor
printer:computer mouse_three_button:computer trackball:computer joystick:game,video,videogame compression:tool,vice minidisc:minidisk,optical floppy_disk:computer
cd:blu-ray,computer,dvd dvd:blu-ray,cd,computer,disk,optical vhs:old,school,tape,vcr camera:photo,selfie,snap,tbt,trip,video camera_with_flash:video video_camera:camcorder,tbt
movie_camera:bollywood,cinema,film,hollywood,record projector:cinema,movie,video film_frames:cinema,movie telephone_receiver:communication,voip pager:communication
fax:communication tv:video radio:entertainment,tbt,video microphone2:music level_slider:music control_knobs:music compass:direction,magnetic,navigation,orienteering
stopwatch:clock,time alarm_clock:hours,hrs,late,time,waiting clock:mantelpiece,time hourglass:done,sand,time,timer hourglass_flowing_sand:done,hours,not,timer,waiting,yolo
satellite:aliens,antenna,contact,dish,science low_battery:drained,electronic,energy,power electric_plug:electricity bulb:comic,electric,idea flashlight:electric,tool,torch
candle:light diya_lamp:light,oil fire_extinguisher:quench money_with_wings:bank,banknote,bill,billion,cash,dollar,fly,million,note,pay dollar:bank,banknote,bill,currency,money,note
yen:bill,currency,money euro:100,bill,currency,money,rich pound:bank,banknote,bill,billion,cash,currency,money,note,pounds coin:dollar,euro,gold,metal,money,rich,silver,treasure
moneybag:bank,bet,billion,cash,cost,dollar,gold,million,paid,paying,pot,rich,win credit_card:bank,cash,charge,money,pay identification_card:credentials,document,license,security
gem:diamond,engagement,jewel,money,romance,wedding treasure_chest:gem,gold,jewels,loot,money,prize,silver,valuables,wealth scales:justice,libra,tool,weight,zodiac
ladder:climb,rung,step toolbox:chest,mechanic,red screwdriver:flathead,handy,tool wrench:home,improvement,spanner,tool hammer:home,improvement,repairs,tool hammer_pick:tool
tools:spanner pick:hammer,mining,tool shovel:bury,dig,garden,hole,plant,scoop,snow,spade carpentry_saw:carpenter,cut,lumber,tool,trim nut_and_bolt:home,improvement,tool
gear:cog,cogwheel,tool mouse_trap:bait,cheese,lure,snare bricks:clay,mortar,wall magnet:attraction,horseshoe,magnetic,negative,positive,shape,u
gun:handgun,revolver,tool,water,weapon bomb:boom,comic,dangerous,explosion,hot firecracker:dynamite,explosive,fireworks,light,pop,popping,spark axe:chop,hatchet,split,wood
knife:chef,cooking,hocho,tool,weapon dagger:weapon crossed_swords:weapon shield:weapon coffin:dead,death,vampire headstone:cemetery,dead,grave,graveyard,memorial,rip,tomb,tombstone
urn:ashes,death amphora:aquarius,cooking,drink,jug,tool,weapon,zodiac crystal_ball:fairy,fairytale,fantasy,fortune,future,magic,tale,tool prayer_beads:clothing,necklace,religion
nazar_amulet:bead,blue,charm,evil-eye,talisman hamsa:amulet,fatima,fortune,guide,hand,mary,miriam,palm,protect,protection barber:cut,fresh,haircut,shave alembic:chemistry,tool
telescope:contact,extraterrestrial,science,tool microscope:experiment,lab,science,tool x_ray:bones,doctor,medical,skeleton,skull,x-ray stethoscope:doctor,heart,medicine
pill:doctor,drugs,medicated,medicine,pills,sick,vitamin syringe:doctor,flu,medicine,needle,shot,sick,tool,vaccination drop_of_blood:bleed,donation,injury,medicine,menstruation
dna:biologist,evolution,gene,genetics,life microbe:amoeba,bacteria,science,virus petri_dish:bacteria,biologist,biology,culture,lab
test_tube:chemist,chemistry,experiment,lab,science thermometer:weather broom:cleaning,sweeping,witch plunger:cup,force,plumber,poop,suction,toilet basket:farming,laundry,picnic
roll_of_paper:toilet,towels toilet:bathroom potable_water:drinking shower:water bath:bathtub,person,taking,tub soap:bar,bathing,clean,cleaning,lather,soapdish
toothbrush:bathroom,clean,dental,hygiene,teeth,toiletry razor:sharp,shave hair_pick:afro,comb,groom sponge:absorbing,cleaning,porous,soak bucket:cask,pail,vat
squeeze_bottle:moisturizer,shampoo,sunscreen bellhop:hotel key:keys,lock,major,password,unlock key2:clue,lock door:back,closet,front chair:seat,sit couch:hotel bed:hotel,sleep
sleeping_accommodation:bedtime,good,goodnight,hotel,nap,night,tired,zzz teddy_bear:plaything,plush,stuffed,toy nesting_dolls:babooshka,baboushka,babushka,matryoshka,russia
frame_photo:art,framed,museum,painting mirror:makeup,reflection,reflector,speculum window:air,frame,fresh,opening,transparent,view shopping_bags:hotel
gift:birthday,bow,box,celebration,christmas,present,surprise balloon:birthday,celebrate,celebration flags:celebration ribbon:celebration magic_wand:magician,witch,wizard
confetti_ball:celebrate,celebration,party,woohoo tada:awesome,birthday,celebrate,celebration,excited,hooray,woohoo dolls:celebration,festival,japanese
folding_hand_fan:clack,clap,cool,cooling,dance,flirt,flutter,hot,shy izakaya_lantern:bar,light,paper,red,restaurant wind_chime:bell,celebration
piñata:candy,celebrate,celebration,cinco,de,festive,mayo,party,pinada mirror_ball:dance,disco,glitter,party red_envelope:gift,good,hóngbāo,lai,luck,money,see envelope:e-mail,email,letter
envelope_with_arrow:communication,down,e-mail,email,letter,mail,outgoing,send,sent incoming_envelope:delivering,e-mail,email,letter,mail,receive,sent e_mail:e-mail,letter
love_letter:heart,mail,romance,valentine inbox_tray:email,letter,mail,receive,zero outbox_tray:email,letter,mail,sent package:box,communication,delivery,parcel,shipping label:tag
placard:demonstration,notice,picket,plaque,protest,sign mailbox_closed:flag,lowered,postbox mailbox:closed,communication,flag,postbox,raised
mailbox_with_mail:flag,open,postbox,raised mailbox_with_no_mail:flag,lowered,open,postbox postbox:mail,mailbox scroll:paper page_with_curl:document,paper
page_facing_up:document,paper bookmark_tabs:marker receipt:accounting,bookkeeping,evidence,invoice,proof bar_chart:data,graph
chart_with_upwards_trend:data,graph,growth,increasing,right chart_with_downwards_trend:data,decreasing,graph,negative calendar:tear-off date:calendar wastebasket:can,garbage,trash
card_index:old,rolodex,school file_cabinet:filing,paper clipboard:do,list,notes newspaper2:rolled-up newspaper:communication
notebook_with_decorative_cover:decorated,education,school,writing ledger:notebook closed_book:education green_book:education,fantasy,library,reading
blue_book:education,fantasy,library,reading orange_book:education,fantasy,library,reading books:education,fantasy,knowledge,library,novels,reading,school,study
book:education,fantasy,knowledge,library,novels,reading safety_pin:diaper,punk,rock link:links triangular_ruler:angle,math,set,slide,triangle
straight_ruler:angle,edge,math,straightedge abacus:calculation,calculator pushpin:collage round_pushpin:location,map scissors:cut,cutting,paper,tool black_nib:pen
paintbrush:painting pencil:communication,media,notes mag:glass,lab,left,left-pointing,magnifying,science,search,tilted,tool
mag_right:contact,glass,lab,magnifying,right-pointing,science,search,tilted,tool lock_with_ink_pen:locked,nib,privacy closed_lock_with_key:bike,locked,secure lock:closed,private
unlock:cracked,open pink_heart:143,adorable,cute,emotion,ily,like,love,special,sweet heart:emotion,love orange_heart:143 yellow_heart:143,cardiac,emotion,ily,love
green_heart:143,emotion,ily,love,romantic light_blue_heart:143,cute,cyan,emotion,ily,like,love,sky,special,teal blue_heart:143,emotion,ily,love,romance
purple_heart:143,bestest,emotion,ily,love black_heart:evil,wicked grey_heart:143,emotion,gray,ily,love,silver,slate,special white_heart:143 brown_heart:143
broken_heart:break,crushed,emotion,heartbroken,lonely,sad heart_exclamation:punctuation two_hearts:143,anniversary,date,dating,emotion,ily,kisses,love,loving,xoxo
revolving_hearts:143,adorbs,anniversary,emotion heartbeat:143,cardio,emotion,ily,love,pulsating,pulse heartpulse:143,emotion,excited,ily,kisses,muah,nervous,xoxo
sparkling_heart:143,emotion,excited,good,ily,kisses,morning,night,sparkle,xoxo cupid:143,adorbs,arrow,date,emotion,heart,ily,love,romance,valentine
gift_heart:143,anniversary,emotion,ily,kisses,ribbon,valentine,xoxo heart_decoration:143,emotion,hearth,purple,white peace:healing,peaceful cross:christ,christian,religion
star_and_crescent:islam,muslim,ramadan,religion om_symbol:hindu,religion wheel_of_dharma:buddhist,religion khanda:deg,fateh,khalsa,religion,sikh,sikhism,tegh
star_of_david:jew,jewish,judaism,religion six_pointed_star:dotted,fortune,jewish,judaism,six-pointed menorah:candelabrum,candlestick,hanukkah,jewish,judaism,religion
yin_yang:difficult,lives,religion,tao,taoist,total orthodox_cross:christian,religion place_of_worship:pray,religion ophiuchus:bearer,serpent,snake,zodiac aries:horoscope,ram,zodiac
taurus:bull,horoscope,ox,zodiac gemini:horoscope,twins,zodiac cancer:crab,horoscope,zodiac leo:horoscope,lion,zodiac virgo:horoscope,zodiac
libra:balance,horoscope,justice,scales,zodiac scorpius:horoscope,scorpion,zodiac sagittarius:archer,horoscope,zodiac capricorn:goat,horoscope,zodiac
aquarius:bearer,horoscope,water,zodiac pisces:fish,horoscope,zodiac id:button,identity atom:atheist accept:acceptable,button,ideograph,japanese mobile_phone_off:cell,telephone
vibration_mode:cell,communication,mobile,phone,telephone u6709:button,charge,free,ideograph,japanese,not u7121:button,charge,free,ideograph,japanese
u7533:application,button,ideograph,japanese u55b6:business,button,ideograph,japanese,open u6708:amount,button,ideograph,japanese,monthly eight_pointed_black_star:*,eight-pointed
vs:button,versus ideograph_advantage:bargain,button,japanese secret:button,ideograph,japanese congratulations:button,ideograph,japanese
u5408:button,grade,ideograph,japanese,passing u6e80:button,ideograph,japanese,no,vacancy u5272:button,discount,ideograph,japanese u7981:button,ideograph,japanese,prohibited
a:blood,button,type b:blood,button,type ab:blood,button,type cl:button o2:blood,button,type sos:button,help x:×,cancel,multiplication,multiply o:circle,heavy,hollow,large,red
no_entry:do,fail,forbidden,not,pass,prohibited,traffic no_entry_sign:forbidden,not,smoke
100:a+,agree,clearly,definitely,faithful,fleek,full,hundred,keep,perfect,point,score,true,truth,yup anger:angry,comic,mad,symbol,upset hotsprings:steaming
no_pedestrians:forbidden,not,prohibited do_not_litter:forbidden,prohibited no_bicycles:bike,forbidden,not,prohibited non_potable_water:dry,non-drinking,non-potable,prohibited
underage:18,eighteen,forbidden,no,not,one,prohibited,restriction no_mobile_phones:cell,forbidden,not,prohibited,telephone no_smoking:forbidden,not,prohibited,smoke
exclamation:!,mark,punctuation,red grey_exclamation:!,mark,outlined,punctuation,white question:?,punctuation,red grey_question:?,mark,outlined,punctuation,white
bangbang:!,!!,double,exclamation,mark,punctuation interrobang:!,!?,?,exclamation,mark,punctuation,question low_brightness:button,dim high_brightness:button,light warning:caution
children_crossing:pedestrian,traffic trident:anchor,emblem,poseidon,ship,tool fleur_de_lis:fleur-de-lis,knights beginner:chevron,green,japanese,leaf,symbol,tool,yellow
recycle:recycling,symbol white_check_mark:✓,button,checked,complete,completed,done,fixed,tick u6307:button,ideograph,japanese,reserved
chart:bank,currency,graph,growth,increasing,market,money,rise,trend,upward,yen sparkle:* eight_spoked_asterisk:*,eight-spoked
negative_squared_cross_mark:×,button,multiplication,multiply,x globe_with_meridians:earth,internet,web,world,worldwide diamond_shape_with_a_dot_inside:comic,geometric
cyclone:dizzy,hurricane,twister,typhoon,weather zzz:comic,good,goodnight,night,sleep,sleeping,sleepy,tired atm:automated,bank,cash,money,sign,teller
wc:bathroom,lavatory,restroom,toilet wheelchair:access,handicap,symbol parking:button elevator:accessibility,hoist,lift u7a7a:button,ideograph,japanese,vacancy
sa:button,charge,japanese,katakana,service customs:packing baggage_claim:arrived,bags,case,checked,journey,packing,plane,ready,travel,trip left_luggage:baggage,case,locker
wireless:broadband,computer,connectivity,hotspot,internet,network,router,smartphone,wi-fi,wifi,wlan mens:bathroom,lavatory,man,men’s,restroom,toilet,wc
womens:bathroom,lavatory,restroom,toilet,wc,woman,women’s baby_symbol:changing restroom:bathroom,lavatory,toilet,wc put_litter_in_its_place:bin,litterbin,sign
cinema:camera,film,movie signal_strength:cell,communication,mobile,phone,telephone koko:button,here,japanese,katakana symbols:&,%,♪,〒 abc:alphabet,input,latin,letters
abcd:input,latin,letters,lowercase capital_abcd:input,latin,letters,uppercase ng:button ok:button,okay up:button,mark,up! cool:button new:button free:button eject:button
arrow_forward:button,play,right,triangle play_pause:arrow,button,right,triangle stop_button:square record_button:circle track_next:arrow,button,scene,triangle
track_previous:arrow,button,last,scene,triangle fast_forward:arrow,button,double,fast-forward rewind:arrow,button,double,fast,reverse arrow_double_up:button,fast
arrow_double_down:button,fast arrow_backward:button,left,reverse,triangle arrow_up_small:button,red,upwards arrow_down_small:button,downwards,red
arrow_right:cardinal,direction,east arrow_left:cardinal,direction,west arrow_up:cardinal,direction,north arrow_down:cardinal,direction,south
arrow_upper_right:direction,intercardinal,northeast,up-right arrow_lower_right:direction,down-right,intercardinal,southeast
arrow_lower_left:direction,down-left,intercardinal,southwest arrow_upper_left:direction,intercardinal,northwest,up-left arrow_up_down:up-down left_right_arrow:left-right
arrow_right_hook:curving,left leftwards_arrow_with_hook:curving,right arrow_heading_up:curving,right arrow_heading_down:curving,right
twisted_rightwards_arrows:button,crossed,shuffle,tracks repeat:arrow,button,clockwise repeat_one:arrow,button,clockwise,once,single
arrows_counterclockwise:again,anticlockwise,button,deja,refresh,rewindershins,vu arrows_clockwise:refresh,reload,vertical musical_note:sound notes:sound heavy_plus_sign:+
heavy_minus_sign:-,−,math heavy_division_sign:÷,divide,math heavy_multiplication_x:×,cancel,multiply,sign heavy_equals_sign:answer,equality,math
infinity:forever,unbounded,universal heavy_dollar_sign:billion,cash,charge,currency,million,money,pay currency_exchange:bank,money wavy_dash:punctuation loop:curl,curly,double
on:mark,on! top:homie,up soon:brb,omw heavy_check_mark:✓,checked,done,tick ballot_box_with_check:✓,checked,done,off,tick radio_button:geometric white_circle:geometric
black_circle:geometric red_circle:geometric blue_circle:geometric small_red_triangle:geometric,pointed,up small_red_triangle_down:geometric,pointed small_orange_diamond:geometric
small_blue_diamond:geometric large_orange_diamond:geometric large_blue_diamond:geometric white_square_button:geometric,outlined black_square_button:geometric
black_small_square:geometric white_small_square:geometric black_medium_small_square:geometric,medium-small white_medium_small_square:geometric,medium-small
black_medium_square:geometric white_medium_square:geometric black_large_square:geometric white_large_square:geometric red_square:card,penalty yellow_square:card,penalty
speaker:low,soft,sound,volume mute:quiet,silent,sound sound:medium,speaker,volume loud_sound:high,music,speaker,volume bell:break,church,sound
no_bell:forbidden,mute,not,prohibited,quiet,silent,slash,sound mega:cheering,sound loudspeaker:address,communication,public,sound speech_left:balloon,dialog
eye_in_speech_bubble:balloon,witness speech_balloon:bubble,comic,dialog,message,sms,talk,text,typing
thought_balloon:bubble,cartoon,cloud,comic,daydream,decisions,dream,idea,invent,invention,realize,think,thoughts,wonder anger_right:angry,balloon,mad spades:card,game
clubs:card,game hearts:card,emotion,game diamonds:card,game black_joker:card,game,wildcard flower_playing_cards:game,japanese mahjong:dragon,game,red clock1:1:00,o’clock,time
clock2:2:00,o’clock,time clock3:3:00,o’clock,time clock4:4:00,o’clock,time clock5:5:00,o’clock,time clock6:6:00,o’clock,time clock7:0,7:00,o’clock clock8:8:00,o’clock,time
clock9:9:00,o’clock,time clock10:10:00,o’clock clock11:11:00,o’clock,time clock12:12:00,o’clock,time clock130:1:30,one-thirty,time clock230:2:30,time,two-thirty
clock330:3:30,three-thirty,time clock430:4:30,four-thirty,time clock530:5:30,five-thirty,time clock630:6:30,six-thirty clock730:7:30,seven-thirty clock830:8:30,eight-thirty,time
clock930:9:30,nine-thirty,time clock1030:10:30,ten-thirty,time clock1130:11:30,eleven-thirty,time clock1230:12:30,time,twelve-thirty female_sign:woman male_sign:man
medical_symbol:aesculapius,medicine,staff flag_white:waving flag_black:waving pirate_flag:jolly,plunder,roger,treasure
checkered_flag:chequered,finish,flags,game,race,racing,sport,win triangular_flag_on_post:construction,golf crossed_flags:celebration,japanese
`;

export const EMOJI_PICKER_KEYWORDS: ReadonlyMap<string, string> = new Map(WORDS.trim().split(/\s+/).map((entry) => {
  const divider = entry.indexOf(':');
  return [entry.slice(0, divider), entry.slice(divider + 1)];
}));
